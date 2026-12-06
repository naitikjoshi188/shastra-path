import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function VersePage() {
  const {
    scriptureSlug,
    chapterNumber,
    verseNumber,
  } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVerse = async () => {
      setLoading(true);

      const {
        data: verseData,
        error: verseError,
      } = await supabase.rpc('get_verse', {
        p_scripture_slug: scriptureSlug,
        p_chapter_number: Number(chapterNumber),
        p_verse_number: Number(verseNumber),
      });

      if (verseError) {
        setError(verseError.message);
      } else if (!verseData) {
        setError('Verse not found.');
      } else {
        setData(verseData);
      }

      setLoading(false);
    };

    fetchVerse();
  }, [scriptureSlug, chapterNumber, verseNumber]);

  if (loading) {
    return (
      <main className="verse-page">
        <p>Loading verse...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="verse-page">
        <p>Error: {error}</p>
      </main>
    );
  }

  return (
    <main className="verse-page">

      <Link
        to={`/scriptures/${scriptureSlug}/${chapterNumber}`}
        className="back-link"
      >
        ← Chapter {chapterNumber}
      </Link>


      <header className="verse-header">

        <p className="verse-label">
          {data.scripture.name}
        </p>

        <p className="verse-reference">
          Chapter {data.chapter.number} · Verse {data.verse.number}
        </p>

        <h1>
          Verse {data.verse.number}
        </h1>

      </header>


      <section className="verse-text-section">

        <p className="sanskrit-text">
          {data.verse.sanskrit}
        </p>

        <p className="transliteration-text">
          {data.verse.transliteration}
        </p>

      </section>


      {data.contents.length > 0 && (
        <section className="content-section">

          <p className="section-label">
            TRANSLATION
          </p>

          {data.contents.map((content, index) => (
            <div
              key={index}
              className="translation-block"
            >

              <p className="source-name">
                {content.source.name}
              </p>

              <p className="translation-text">
                {content.translation}
              </p>

            </div>
          ))}

        </section>
      )}


      {data.word_meanings.length > 0 && (
        <section className="content-section">

          <p className="section-label">
            WORD MEANINGS
          </p>

          <div className="word-meanings">

            {data.word_meanings.map((word) => (
              <div
                key={word.position}
                className="word-row"
              >

                <div className="word-original">
                  {word.word}
                </div>

                <div className="word-transliteration">
                  {word.transliteration}
                </div>

                <div className="word-meaning">
                  {word.meaning}
                </div>

              </div>
            ))}

          </div>

        </section>
      )}


      {data.contents.length > 0 &&
        data.contents.some((content) => content.purport) && (
          <section className="content-section">

            <p className="section-label">
              PURPORT
            </p>

            {data.contents.map((content, index) =>
              content.purport ? (
                <div
                  key={index}
                  className="purport-block"
                >

                  <p className="source-name">
                    {content.source.name}
                  </p>

                  <p className="purport-text">
                    {content.purport}
                  </p>

                </div>
              ) : null
            )}

          </section>
        )}


      {data.topics.length > 0 && (
        <section className="content-section">

          <p className="section-label">
            TOPICS
          </p>

          <div className="topic-list">

            {data.topics.map((topic) => (
              <span
                key={topic.slug}
                className="topic-tag"
              >
                {topic.name}
              </span>
            ))}

          </div>

        </section>
      )}


      {data.references.length > 0 && (
        <section className="content-section">

          <p className="section-label">
            RELATED VERSES
          </p>

          <div className="reference-list">

            {data.references.map((reference, index) => (
              <div
                key={index}
                className="reference-item"
              >
                <span>
                  {reference.verse.scripture}
                </span>

                <span>
                  {reference.verse.chapter}.
                  {reference.verse.verse}
                </span>

                <span>
                  {reference.relationship}
                </span>
              </div>
            ))}

          </div>

        </section>
      )}

    <nav className="verse-navigation">
      {data.navigation.previous !== null ? (
        <Link
          to={`/scriptures/${scriptureSlug}/${chapterNumber}/${data.navigation.previous}`}
          className="verse-nav-button"
        >
          <span className="verse-nav-label">PREVIOUS</span>
          <span className="verse-nav-text">
            ← Verse {data.navigation.previous}
          </span>
        </Link>
      ) : (
        <div />
      )}

      {data.navigation.next !== null ? (
        <Link
          to={`/scriptures/${scriptureSlug}/${chapterNumber}/${data.navigation.next}`}
          className="verse-nav-button verse-nav-next"
        >
          <span className="verse-nav-label">NEXT</span>
          <span className="verse-nav-text">
            Verse {data.navigation.next} →
          </span>
        </Link>
      ) : (
        <div />
      )}
    </nav>

    </main>
  );
}

export default VersePage;