import { Link } from 'react-router-dom';

export default function DestinationCard({ dest }) {
  return (
    <div className="destination-card">
      <img src={dest.image} alt={dest.name} loading="lazy" className="card-img" />
      <div className="card-body">
        <p className="card-location">
          <i className="fas fa-map-marker-alt" /> {dest.state}
        </p>
        <h3 className="card-name">{dest.name}</h3>
        <p className="card-desc">{dest.shortDescription}</p>
        <Link to={`/destination/${dest._id}`} className="btn btn-primary btn-sm card-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}
