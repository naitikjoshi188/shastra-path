import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="navbar-logo">
          Shastra Path
        </Link>

        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/scriptures">Scriptures</Link>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;