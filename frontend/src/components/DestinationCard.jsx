import { Link } from 'react-router-dom';
import { formatBudget } from '../utils/helpers.jsx';

export default function DestinationCard({ dest }) {
  return (
    <div className="destination-card">
      <div className="card-image-wrapper">
        <img src={dest.image} alt={dest.name} loading="lazy" />
      </div>

      <div className="card-body">
        <div className="card-top-row">
          <span className="card-category-tag">{dest.category}</span>
          <span className="card-rating-tag">
            <i className="fas fa-star" /> {dest.rating?.toFixed(1)}
          </span>
        </div>
        <div className="card-location">
          <i className="fas fa-map-marker-alt" />
          <span>{dest.state}</span>
        </div>
        <h3 className="card-name">{dest.name}</h3>
        <p className="card-desc">{dest.shortDescription}</p>
        <div className="card-meta">
          <div className="card-meta-item">
            <i className="fas fa-calendar-alt" />
            <span>{dest.bestTimeToVisit}</span>
          </div>
        </div>
        <div className="card-footer">
          <div className="card-budget">
            Budget / person
            <strong>{formatBudget(dest.estimatedBudget)}</strong>
          </div>
          <Link to={`/destination/${dest._id}`} className="btn btn-primary btn-sm">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
