import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer" id="contact" aria-label="Site footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="nav-logo">
              <i className="fas fa-paper-plane" /> Trip<em>Mate</em>
            </Link>
            <p>Your trusted travel companion for discovering India's most beautiful destinations.</p>
            <div className="footer-social">
              <a href="#" aria-label="Facebook"><i className="fab fa-facebook-f" /></a>
              <a href="#" aria-label="Instagram"><i className="fab fa-instagram" /></a>
              <a href="#" aria-label="Twitter"><i className="fab fa-twitter" /></a>
              <a href="#" aria-label="YouTube"><i className="fab fa-youtube" /></a>
            </div>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/explore">Explore</Link>
            <a href="/#packages">Packages</a>
          </div>

          <div className="footer-col">
            <h4>Categories</h4>
            <Link to="/explore?category=Hill+Station">Hill Stations</Link>
            <Link to="/explore?category=Beach">Beaches</Link>
            <Link to="/explore?category=Historical">Historical</Link>
            <Link to="/explore?category=Adventure">Adventure</Link>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <div className="footer-contact-item">
              <i className="fas fa-envelope" /><span>jebastin@tripmate.in</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-phone" /><span>+91 96268 52787</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 TripMate. All rights reserved.</span>
          <span>Made with <i className="fas fa-heart" style={{ color: '#E74C3C' }} /> for Indian travellers</span>
        </div>
      </div>
    </footer>
  );
}
