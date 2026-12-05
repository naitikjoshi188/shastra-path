import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ChapterPage() {
  const {
    scriptureSlug,
    chapterNumber,
  } = useParams();

  const [scripture, setScripture] = useState(null);
  const [chapter, setChapter] = useState(null);
  const [verses, setVerses] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChapter = async () => {
      setLoading(true);

      // 1. Get scripture
      const {
        data: scriptureData,
        error: scriptureError,
      } = await supabase
        .from('scriptures')
        .select('*')
        .eq('slug', scriptureSlug)
        .single();

      if (scriptureError) {
        setError(scriptureError.message);
        setLoading(false);
        return;
      }

      setScripture(scriptureData);

      // 2. Get section
      const {
        data: sectionData,
        error: sectionError,
      } = await supabase
        .from('sections')
        .select('*')
        .eq('scripture_id', scriptureData.id)
        .order('section_number')
        .limit(1)
        .single();

      if (sectionError) {
        setError(sectionError.message);
        setLoading(false);
        return;
      }

      // 3. Get chapter
      const {
        data: chapterData,
        error: chapterError,
      } = await supabase
        .from('chapters')
        .select('*')
        .eq('section_id', sectionData.id)
        .eq('chapter_number', Number(chapterNumber))
        .single();

      if (chapterError) {
        setError(chapterError.message);
        setLoading(false);
        return;
      }

      setChapter(chapterData);

      // 4. Get verses
      const {
        data: versesData,
        error: versesError,
      } = await supabase
        .from('verses')
        .select('*')
        .eq('chapter_id', chapterData.id)
        .order('verse_number');

      if (versesError) {
        setError(versesError.message);
        setLoading(false);
        return;
      }

      setVerses(versesData);

      setLoading(false);
    };

    fetchChapter();
  }, [scriptureSlug, chapterNumber]);

  if (loading) {
    return (
      <main className="chapter-page">
        <p>Loading chapter...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="chapter-page">
        <p>Error: {error}</p>
      </main>
    );
  }

  if (!scripture || !chapter) {
    return (
      <main className="chapter-page">
        <h1>Chapter not found</h1>
      </main>
    );
  }

  return (
    <main className="chapter-page">

      <section className="chapter-header">

        <Link
          to={`/scriptures/${scriptureSlug}`}
          className="back-link"
        >
          ← {scripture.name}
        </Link>

        <p className="chapter-label">
          CHAPTER {chapter.chapter_number}
        </p>

        <h1>
          {chapter.title}
        </h1>

        {chapter.description && (
          <p className="chapter-description">
            {chapter.description}
          </p>
        )}

      </section>


      <section className="verses-section">

        <div className="verses-heading">

          <p className="section-label">
            VERSES
          </p>

          <h2>
            Chapter {chapter.chapter_number}
          </h2>

          <p>
            Read the verses of this chapter.
          </p>

        </div>


        <div className="verse-list">

          {verses.map((verse) => (
            <Link
              key={verse.id}
              to={`/scriptures/${scriptureSlug}/${chapterNumber}/${verse.verse_number}`}
              className="verse-item"
            >

              <span className="verse-number">
                {String(verse.verse_number).padStart(2, '0')}
              </span>

              <div className="verse-preview">

                <p className="sanskrit-preview">
                  {verse.sanskrit}
                </p>

                {verse.transliteration && (
                  <p className="transliteration-preview">
                    {verse.transliteration}
                  </p>
                )}

              </div>

              <span className="verse-arrow">
                →
              </span>

            </Link>
          ))}

        </div>

      </section>

    </main>
  );
}

export default ChapterPage;