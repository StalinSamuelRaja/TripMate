import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      {/* Brand bar — dark navy */}
      <div className="nav-brand-bar">
        <Link to="/" className="nav-brand-logo">
          TRIPMATE
          <span>Your Travel Partner</span>
        </Link>
      </div>

      {/* Links bar — teal */}
      <nav className="navbar" id="navbar" aria-label="Main navigation">
        <div className="container">
          <ul className="nav-links" role="list">
            <li><Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link></li>
            <li><Link to="/explore" className={location.pathname === '/explore' ? 'active' : ''}>Destinations</Link></li>
            <li><a href="/#packages">Trip Planner</a></li>
            <li><a href="/#why-choose">About</a></li>
            <li><a href="/#contact">Contact Us</a></li>
          </ul>
          <button
            className={`nav-toggle${mobileOpen ? ' open' : ''}`}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(o => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <nav className={`nav-mobile${mobileOpen ? ' open' : ''}`} id="nav-mobile">
        <Link to="/">Home</Link>
        <Link to="/explore">Destinations</Link>
        <a href="/#packages">Trip Planner</a>
        <a href="/#why-choose">About</a>
        <a href="/#contact">Contact Us</a>
      </nav>
    </>
  );
}
