import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import AOS from 'aos';
import destinationService from '../services/destinationService';
import { formatBudget, renderStars } from '../utils/helpers.jsx';

export default function DestinationDetails() {
  const { id } = useParams();
  const [dest,      setDest]      = useState(null);
  const [loading,   setLoading]   = useState(true);
  const [error,     setError]     = useState(false);
  const [activeImg, setActiveImg] = useState('');
  const [lightbox,  setLightbox]  = useState('');

  useEffect(() => {
    AOS.init({ duration: 700, once: true });
    destinationService.getById(id).then(({ data, error }) => {
      if (error || !data) { setError(true); }
      else { setDest(data); setActiveImg(data.image); }
      setLoading(false);
    });
  }, [id]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(''); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (loading) return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="loading-wrapper">
        <div className="spinner" />
        <span>Loading destination…</span>
      </div>
    </div>
  );

  if (error || !dest) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="empty-state">
        <i className="fas fa-exclamation-circle empty-icon" />
        <h3>Destination Not Found</h3>
        <p>The destination you're looking for doesn't exist or has been removed.</p>
        <Link to="/explore" className="btn btn-primary" style={{ marginTop: 24 }}>
          <i className="fas fa-compass" /> Back to Explore
        </Link>
      </div>
    </div>
  );

  const allImages = [dest.image, ...(dest.gallery || [])].slice(0, 5);

  return (
    <main>
      {/* Hero */}
      <section className="details-hero">
        <div
          className="details-hero-bg"
          style={{ backgroundImage: `url(${dest.image})` }}
        />
        <div className="details-hero-overlay" />
        <div className="container">
          <div className="details-hero-content">
            <nav className="details-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <i className="fas fa-chevron-right" />
              <Link to="/explore">Explore</Link>
              <i className="fas fa-chevron-right" />
              <span>{dest.name}</span>
            </nav>
            <div className="details-meta" style={{ marginBottom: 12 }}>
              <span className="badge badge-accent">{dest.category}</span>
            </div>
            <h1 className="details-title">{dest.name}</h1>
            <div className="details-meta">
              <div className="details-meta-item">
                <i className="fas fa-map-marker-alt" />
                <span>{dest.location}, {dest.state}</span>
              </div>
              <div className="details-meta-item">
                <i className="fas fa-star" style={{ color: 'var(--accent-dark)' }} />
                <span>{dest.rating?.toFixed(1)}</span>
              </div>
              <div className="details-meta-item">
                <i className="fas fa-wallet" />
                <span>{formatBudget(dest.estimatedBudget)}</span>
              </div>
              <div className="details-meta-item">
                <i className="fas fa-calendar-alt" />
                <span>{dest.bestTimeToVisit}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="gallery-section" aria-label="Destination gallery">
        <div className="container">
          <div
            className="gallery-main"
            data-aos="fade-up"
            onClick={() => setLightbox(activeImg)}
            style={{ cursor: 'zoom-in' }}
          >
            <img src={activeImg} alt={dest.name} id="gallery-main-img" />
          </div>
          <div className="gallery-thumbs" data-aos="fade-up" data-aos-delay="100">
            {allImages.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${dest.name} ${i + 1}`}
                onClick={() => setActiveImg(img)}
                style={{
                  cursor: 'pointer',
                  opacity: activeImg === img ? 1 : 0.65,
                  border: `3px solid ${activeImg === img ? 'var(--accent)' : 'transparent'}`,
                  borderRadius: 8,
                  transition: 'all 0.2s',
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Details Body */}
      <section className="details-body" aria-label="Destination information">
        <div className="container">
          <div className="details-grid">

            {/* Left Column */}
            <div className="details-left">
              <div data-aos="fade-up">
                <h2 className="details-section-title">
                  <i className="fas fa-info-circle" /> About this Destination
                </h2>
                <p className="details-description">{dest.description}</p>
              </div>

              <div data-aos="fade-up">
                <h2 className="details-section-title">
                  <i className="fas fa-map-pin" /> Top Attractions
                </h2>
                <div className="attractions-list">
                  {dest.attractions?.map(a => (
                    <div className="attraction-item" key={a}>
                      <i className="fas fa-check-circle" />
                      <span>{a}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div data-aos="fade-up">
                <h2 className="details-section-title">
                  <i className="fas fa-lightbulb" /> Travel Tips
                </h2>
                <div className="tips-list">
                  {dest.travelTips?.map(t => (
                    <div className="tip-item" key={t}>
                      <i className="fas fa-lightbulb" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="details-sidebar" aria-label="Destination quick info">
              <div className="info-card" data-aos="fade-up">
                <div className="info-card-header">
                  <h3><i className="fas fa-info-circle" /> Quick Information</h3>
                </div>
                <div className="info-card-body">
                  {[
                    ['fa-map-marker-alt', 'Location',    `${dest.location}, ${dest.state}`],
                    ['fa-tag',           'Category',    dest.category],
                    ['fa-flag',          'State',       dest.state],
                    ['fa-calendar-check','Best Time',   dest.bestTimeToVisit],
                    ['fa-wallet',        'Budget / person', formatBudget(dest.estimatedBudget)],
                  ].map(([icon, label, val]) => (
                    <div className="info-row" key={label}>
                      <div className="info-row-icon"><i className={`fas ${icon}`} /></div>
                      <div className="info-row-content">
                        <p className="info-row-label">{label}</p>
                        <p className="info-row-value">{val}</p>
                      </div>
                    </div>
                  ))}
                  <div className="info-row">
                    <div className="info-row-icon"><i className="fas fa-star" /></div>
                    <div className="info-row-content">
                      <p className="info-row-label">Rating</p>
                      <div className="stars">{renderStars(dest.rating)}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="info-card" data-aos="fade-up" data-aos-delay="100">
                <div className="info-card-header">
                  <h3><i className="fas fa-compass" /> Plan Your Trip</h3>
                </div>
                <div className="info-card-body" style={{ padding: 24 }}>
                  <p style={{ fontSize: '0.9375rem', color: 'var(--text-medium)', marginBottom: 20, lineHeight: 1.6 }}>
                    Ready to explore this destination? Start planning your perfect trip today.
                  </p>
                  <Link to="/explore" className="btn btn-primary btn-full" style={{ marginBottom: 10 }}>
                    <i className="fas fa-search" /> Explore More
                  </Link>
                  <a href="/#packages" className="btn btn-outline btn-full">
                    <i className="fas fa-suitcase" /> View Packages
                  </a>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="lightbox"
          style={{ display: 'flex' }}
          onClick={() => setLightbox('')}
          role="dialog"
          aria-label="Image lightbox"
        >
          <button
            className="lightbox-close"
            onClick={() => setLightbox('')}
            aria-label="Close lightbox"
          >
            <i className="fas fa-times" />
          </button>
          <img
            src={lightbox}
            alt="Gallery"
            onClick={e => e.stopPropagation()}
          />
        </div>
      )}
    </main>
  );
}
