import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const isTransparent =
    location.pathname === '/' || location.pathname.startsWith('/destination');

  useEffect(() => {
    setScrolled(false);
    if (!isTransparent) return;
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isTransparent, location.pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const navClass = `navbar${isTransparent && !scrolled ? ' transparent' : ' scrolled'}`;

  return (
    <>
      <nav className={navClass} id="navbar" aria-label="Main navigation">
        <div className="container">
          <Link to="/" className="nav-logo">
            <i className="fas fa-paper-plane" /> Trip<em>Mate</em>
          </Link>
          <ul className="nav-links" role="list">
            <li><Link to="/">Home</Link></li>
            <li>
              <Link to="/explore" className={location.pathname === '/explore' ? 'active' : ''}>
                Explore
              </Link>
            </li>
            <li><a href="/#packages">Packages</a></li>
            <li><a href="/#why-choose">About</a></li>
            <li><a href="/#contact">Contact</a></li>
            <li><Link to="/explore" className="nav-cta btn">Get Started</Link></li>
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

      <nav className={`nav-mobile${mobileOpen ? ' open' : ''}`} id="nav-mobile">
        <Link to="/">Home</Link>
        <Link to="/explore" className={location.pathname === '/explore' ? 'active' : ''}>Explore</Link>
        <a href="/#packages">Packages</a>
        <a href="/#why-choose">About</a>
        <a href="/#contact">Contact</a>
        <Link to="/explore" className="btn btn-primary btn-full">Get Started</Link>
      </nav>
    </>
  );
}
