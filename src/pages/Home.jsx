import { Link } from 'react-router-dom';

function Home() {
  return (
    <main className="home">

      {/* Hero */}

      <section className="hero">
        <div className="hero-content">

          <p className="hero-label">
            SHASTRA PATH
          </p>

          <h1>
            Explore the wisdom
            <br />
            of the scriptures.
          </h1>

          <p className="hero-description">
            Read, study, and reflect on the timeless teachings
            of the Vedic scriptures.
          </p>

          <Link
            to="/scriptures"
            className="primary-button"
          >
            Explore Scriptures
          </Link>

        </div>
      </section>


      {/* Featured Scriptures */}

      <section className="featured-section">

        <div className="section-heading">
          <p className="section-label">
            SCRIPTURE LIBRARY
          </p>

          <h2>
            Begin your journey
          </h2>

          <p>
            Explore the foundational texts of the
            Vaishnava tradition.
          </p>
        </div>


        <div className="scripture-grid">

          <Link
            to="/scriptures/bhagavad-gita"
            className="scripture-card"
          >
            <div className="card-number">
              01
            </div>

            <h3>
              Bhagavad-gītā
            </h3>

            <p>
              The dialogue between Śrī Kṛṣṇa
              and Arjuna on the battlefield of Kurukṣetra.
            </p>

            <span>
              Explore →
            </span>
          </Link>


          <div className="scripture-card coming-soon">

            <div className="card-number">
              02
            </div>

            <h3>
              Śrīmad Bhāgavatam
            </h3>

            <p>
              The great Purāṇa describing the
              science of devotional service.
            </p>

            <span>
              Coming soon
            </span>

          </div>

        </div>

      </section>


      {/* Philosophy */}

      <section className="philosophy-section">

        <div className="philosophy-content">

          <p className="section-label">
            READ • REFLECT • LEARN
          </p>

          <h2>
            Knowledge becomes meaningful
            when it is understood.
          </h2>

          <p>
            Shastra Path is designed to make studying
            scripture simple, organized, and deeply
            accessible.
          </p>

        </div>

      </section>

    </main>
  );
}

export default Home;