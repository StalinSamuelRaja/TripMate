import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';
import destinationService from '../services/destinationService';

const FEATURES = [
  ['fa-map-marked-alt', 'Expert Curation',    'Handpicked destinations vetted by travel experts.'],
  ['fa-shield-alt',     'Safe & Trusted',      'Verified listings and secure booking process.'],
  ['fa-wallet',         'Best Prices',         'Competitive rates with no hidden charges.'],
  ['fa-headset',        '24/7 Support',        'Round-the-clock customer support for travellers.'],
];

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [packages, setPackages] = useState([]);
  const [reviews,  setReviews]  = useState([]);
  const [search,   setSearch]   = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    Promise.allSettled([
      destinationService.getFeatured(),
      destinationService.getPackages(),
      destinationService.getReviews(),
    ]).then(([feat, pkgs, revs]) => {
      if (feat.value?.data?.data) setFeatured(feat.value.data.data);
      if (pkgs.value?.data?.data) setPackages(pkgs.value.data.data);
      if (revs.value?.data?.data) setReviews(revs.value.data.data);
    });
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/explore?search=${encodeURIComponent(search.trim())}`);
  };

  return (
    <main>
      {/* ── HERO ── */}
      <section className="hero loaded" aria-label="Hero section">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Discover Your <span>Next</span><br />Adventure
            </h1>
            <p className="hero-subtitle">
              Explore breathtaking destinations, discover hidden gems, and plan your
              perfect journey across India with TripMate.
            </p>
            <form className="hero-search" onSubmit={handleSearch}>
              <i className="fas fa-search" />
              <input
                type="text"
                placeholder="Search destinations — Ooty, Goa, Ladakh…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button type="submit">Search</button>
            </form>
            <div className="hero-actions">
              <Link to="/explore" className="btn btn-outline-white btn-lg">
                <i className="fas fa-compass" /> Browse Destinations
              </Link>
              <a href="#packages" className="btn btn-accent btn-lg">
                <i className="fas fa-suitcase" /> View Packages
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── POPULAR DESTINATIONS ── */}
      <section className="section popular-destinations" aria-label="Popular destinations">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Top Picks</span>
            <h2 className="section-title">Popular Destinations</h2>
            <p className="section-subtitle">
              Handpicked destinations loved by thousands of travellers.
            </p>
          </div>

          {featured.length > 0 ? (
            <div className="destinations-grid">
              {featured.slice(0, 3).map(dest => (
                <DestinationCard key={dest._id} dest={dest} />
              ))}
            </div>
          ) : (
            <div className="loading-wrapper"><div className="spinner" /></div>
          )}

          <div className="section-actions">
            <Link to="/explore" className="btn btn-primary btn-lg">
              <i className="fas fa-compass" /> Explore All Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* ── PACKAGES ── */}
      <section className="section section-alt" id="packages" aria-label="Travel packages">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Travel Packages</span>
            <h2 className="section-title">Curated Travel Packages</h2>
            <p className="section-subtitle">
              Carefully curated packages for every kind of traveller.
            </p>
          </div>
          <div className="packages-grid">
            {packages.slice(0, 3).map((pkg) => (
              <div className="package-card" key={pkg._id}>
                <div className="package-img">
                  <img src={pkg.image} alt={pkg.name} loading="lazy" />
                  <span className="package-duration">
                    <i className="fas fa-clock" /> {pkg.duration}
                  </span>
                </div>
                <div className="package-body">
                  <div className="package-destination">
                    <i className="fas fa-map-marker-alt" />{pkg.destination}
                  </div>
                  <h3 className="package-name">{pkg.name}</h3>
                  <div className="package-includes">
                    {pkg.includes?.map(inc => <span key={inc}>{inc}</span>)}
                  </div>
                  <div className="package-footer">
                    <div>
                      <p className="package-price-label">Starting from</p>
                      <p className="package-price">
                        ₹{pkg.estimatedCost?.toLocaleString('en-IN')}
                        <sub>/person</sub>
                      </p>
                    </div>
                    <Link to="/explore" className="btn btn-primary btn-sm">Book Now</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ── */}
      <section className="section" id="why-choose" aria-label="Why choose TripMate">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Why TripMate</span>
            <h2 className="section-title">Your Perfect Travel Companion</h2>
            <p className="section-subtitle">
              We make travel planning effortless and affordable for every traveller.
            </p>
          </div>
          <div className="features-grid">
            {FEATURES.map(([icon, title, desc]) => (
              <div className="feature-card" key={title}>
                <div className="feature-icon"><i className={`fas ${icon}`} /></div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="section section-alt" aria-label="Traveller reviews">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Testimonials</span>
            <h2 className="section-title">What Travellers Say</h2>
            <p className="section-subtitle">
              Real stories from real travellers who discovered India with TripMate.
            </p>
          </div>
          <div className="testimonials-grid">
            {reviews.map((rev) => (
              <div className="review-card" key={rev._id}>
                <div className="review-header">
                  <img src={rev.userAvatar} alt={rev.userName} className="review-avatar" />
                  <div>
                    <p className="review-author-name">{rev.userName}</p>
                    <p className="review-destination">{rev.destination}</p>
                  </div>
                </div>
                <div className="review-stars">
                  {[...Array(5)].map((_, j) => (
                    <i key={j} className={j < rev.rating ? 'fas fa-star' : 'far fa-star'} />
                  ))}
                </div>
                <p className="review-text">{rev.comment}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-banner" aria-label="Call to action">
        <div className="container">
          <h2 className="section-title">Ready for Your Next Adventure?</h2>
          <p className="section-subtitle">
            Explore the beauty of India with TripMate.
          </p>
          <div className="cta-actions">
            <Link to="/explore" className="btn btn-accent btn-lg">
              <i className="fas fa-compass" /> Explore Destinations
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
