import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function ScripturePage() {
  const { scriptureSlug } = useParams();

  const [scripture, setScripture] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchScripture = async () => {
      setLoading(true);

      // Get scripture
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

      // Get sections belonging to this scripture
      const {
        data: sectionsData,
        error: sectionsError,
      } = await supabase
        .from('sections')
        .select('*')
        .eq('scripture_id', scriptureData.id)
        .order('section_number');

      if (sectionsError) {
        setError(sectionsError.message);
        setLoading(false);
        return;
      }

      // Get chapters belonging to those sections
      const sectionIds = sectionsData.map(
        (section) => section.id
      );

      if (sectionIds.length === 0) {
        setChapters([]);
        setLoading(false);
        return;
      }

      const {
        data: chaptersData,
        error: chaptersError,
      } = await supabase
        .from('chapters')
        .select('*')
        .in('section_id', sectionIds)
        .order('chapter_number');

      if (chaptersError) {
        setError(chaptersError.message);
        setLoading(false);
        return;
      }

      setChapters(chaptersData);
      setLoading(false);
    };

    fetchScripture();
  }, [scriptureSlug]);

  if (loading) {
    return (
      <main className="scripture-page">
        <p>Loading scripture...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="scripture-page">
        <p>Error: {error}</p>
      </main>
    );
  }

  if (!scripture) {
    return (
      <main className="scripture-page">
        <h1>Scripture not found</h1>
      </main>
    );
  }

  return (
    <main className="scripture-page">

      <section className="scripture-header">

        <Link
          to="/scriptures"
          className="back-link"
        >
          ← All Scriptures
        </Link>

        <p className="section-label">
          SCRIPTURE
        </p>

        <h1>
          {scripture.name}
        </h1>

        <p className="scripture-description">
          {scripture.description}
        </p>

        <div className="scripture-meta">
          <span>{scripture.language}</span>
          <span>{scripture.tradition}</span>
        </div>

      </section>


      <section className="chapters-section">

        <div className="chapters-heading">
          <p className="section-label">
            CONTENTS
          </p>

          <h2>
            Chapters
          </h2>
        </div>


        <div className="chapter-list">

          {chapters.map((chapter) => (
            <Link
              key={chapter.id}
              to={`/scriptures/${scriptureSlug}/${chapter.chapter_number}`}
              className="chapter-item"
            >

              <span className="chapter-number">
                {String(chapter.chapter_number).padStart(2, '0')}
              </span>

              <div className="chapter-info">
                <h3>
                  {chapter.title}
                </h3>

                {chapter.description && (
                  <p>
                    {chapter.description}
                  </p>
                )}
              </div>

              <span className="chapter-arrow">
                →
              </span>

            </Link>
          ))}

        </div>

      </section>

    </main>
  );
}

export default ScripturePage;