import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

function Scriptures() {
  const [scriptures, setScriptures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchScriptures = async () => {
      const { data, error } = await supabase
        .from('scriptures')
        .select('*')
        .order('name');

      if (error) {
        setError(error.message);
      } else {
        setScriptures(data);
      }

      setLoading(false);
    };

    fetchScriptures();
  }, []);

  if (loading) {
    return (
      <main className="library-page">
        <p>Loading scriptures...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="library-page">
        <p>Error: {error}</p>
      </main>
    );
  }

  return (
    <main className="library-page">

      <section className="library-header">
        <p className="section-label">
          SCRIPTURE LIBRARY
        </p>

        <h1>
          Scriptures
        </h1>

        <p>
          Explore the timeless teachings preserved
          in the Vedic tradition.
        </p>
      </section>


      <section className="library-grid">

        {scriptures.map((scripture) => (
          <Link
            key={scripture.id}
            to={`/scriptures/${scripture.slug}`}
            className="library-card"
          >

            <div className="library-card-top">
              <span>
                {scripture.language}
              </span>

              <span>
                {scripture.tradition}
              </span>
            </div>

            <h2>
              {scripture.name}
            </h2>

            <p>
              {scripture.description}
            </p>

            <div className="library-card-footer">
              <span>
                Explore scripture
              </span>

              <span>
                →
              </span>
            </div>

          </Link>
        ))}

      </section>

    </main>
  );
}

export default Scriptures;