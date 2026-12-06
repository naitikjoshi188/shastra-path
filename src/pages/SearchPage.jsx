import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q')?.trim() || '';

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const search = async () => {
      if (!query) {
        setResults([]);
        return;
      }

      setLoading(true);
      setError(null);

      const { data, error: searchError } = await supabase
        .from('verses')
        .select(`
          id,
          verse_number,
          sanskrit,
          transliteration,
          chapters (
            chapter_number,
            title,
            sections (
              scriptures (
                name,
                slug
              )
            )
          )
        `)
        .or(
          `sanskrit.ilike.%${query}%,transliteration.ilike.%${query}%`
        )
        .order('verse_number');

      if (searchError) {
        setError(searchError.message);
      } else {
        setResults(data || []);
      }

      setLoading(false);
    };

    search();
  }, [query]);

  return (
    <main className="search-page">
      <header className="search-header">
        <p className="section-label">SEARCH</p>

        <h1>Search Shastra Path</h1>

        {query && (
          <p className="search-query">
            Results for "{query}"
          </p>
        )}
      </header>

      {!query && (
        <div className="search-empty">
          <p>Enter a search term to find verses.</p>
        </div>
      )}

      {loading && (
        <div className="search-empty">
          <p>Searching...</p>
        </div>
      )}

      {error && (
        <div className="search-empty">
          <p>Error: {error}</p>
        </div>
      )}

      {!loading && !error && query && results.length === 0 && (
        <div className="search-empty">
          <p>No verses found for "{query}".</p>
        </div>
      )}

      {!loading && !error && results.length > 0 && (
        <section className="search-results">
          {results.map((result) => {
            const scripture =
              result.chapters?.sections?.scriptures;

            const chapter = result.chapters;

            return (
              <Link
                key={result.id}
                to={`/scriptures/${scripture.slug}/${chapter.chapter_number}/${result.verse_number}`}
                className="search-result"
              >
                <div className="search-result-header">
                  <span className="search-result-scripture">
                    {scripture.name}
                  </span>

                  <span className="search-result-reference">
                    {chapter.chapter_number}.{result.verse_number}
                  </span>
                </div>

                <p className="search-result-sanskrit">
                  {result.sanskrit}
                </p>

                {result.transliteration && (
                  <p className="search-result-transliteration">
                    {result.transliteration}
                  </p>
                )}
              </Link>
            );
          })}
        </section>
      )}
    </main>
  );
}

export default SearchPage;