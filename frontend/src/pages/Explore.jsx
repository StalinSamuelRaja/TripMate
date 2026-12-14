import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import DestinationCard from '../components/DestinationCard';
import destinationService from '../services/destinationService';
import { debounce } from '../utils/helpers.jsx';

const CATEGORIES = ['Hill Station', 'Beach', 'Historical', 'Adventure', 'Nature', 'Religious'];
const STATES = ['Tamil Nadu', 'Goa', 'Kerala', 'Rajasthan', 'Uttar Pradesh', 'Ladakh', 'Karnataka', 'Uttarakhand'];

export default function Explore() {
  const [searchParams] = useSearchParams();

  const [destinations, setDestinations] = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [searchInput,  setSearchInput]  = useState(searchParams.get('search') || '');

  const [filters, setFilters] = useState({
    search:   searchParams.get('search')   || '',
    category: searchParams.get('category') || '',
    state:    '',
    sort:     '',
  });

  const fetchDestinations = useCallback(async (currentFilters) => {
    setLoading(true);
    const params = { page: 1, limit: 50 };
    if (currentFilters.search)   params.search   = currentFilters.search;
    if (currentFilters.category) params.category = currentFilters.category;
    if (currentFilters.state)    params.state    = currentFilters.state;
    if (currentFilters.sort)     params.sort     = currentFilters.sort;

    const { data } = await destinationService.getAll(params);
    if (data?.data) {
      setDestinations(data.data);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchDestinations(filters);
  }, [filters, fetchDestinations]);

  const debouncedSearch = useCallback(
    debounce((val) => setFilters(f => ({ ...f, search: val })), 400),
    []
  );

  const handleSearchChange = (e) => {
    setSearchInput(e.target.value);
    debouncedSearch(e.target.value);
  };

  const clearFilters = () => {
    setSearchInput('');
    setFilters({ search: '', category: '', state: '', sort: '' });
  };

  return (
    <main>
      {/* Header */}
      <section className="explore-header">
        <div className="container">
          <span className="section-label">Destinations</span>
          <h1 className="section-title">Explore India</h1>
          <p className="section-subtitle">
            Discover breathtaking destinations across India's diverse landscapes.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="explore-filters">
        <div className="container">
          <div className="filters-row">
            <div className="filter-search">
              <i className="fas fa-search" />
              <input
                type="text"
                placeholder="Search destinations…"
                value={searchInput}
                onChange={handleSearchChange}
              />
            </div>

            <select
              className="filter-select"
              value={filters.category}
              onChange={e => setFilters(f => ({ ...f, category: e.target.value }))}
            >
              <option value="">All Categories</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select
              className="filter-select"
              value={filters.state}
              onChange={e => setFilters(f => ({ ...f, state: e.target.value }))}
            >
              <option value="">All States</option>
              {STATES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select
              className="filter-select"
              value={filters.sort}
              onChange={e => setFilters(f => ({ ...f, sort: e.target.value }))}
            >
              <option value="">Sort By</option>
              <option value="name_asc">Name A–Z</option>
              <option value="name_desc">Name Z–A</option>
              <option value="budget_asc">Budget: Low to High</option>
              <option value="budget_desc">Budget: High to Low</option>
            </select>

            <button className="btn btn-outline btn-sm" onClick={clearFilters}>
              <i className="fas fa-times" /> Clear
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="explore-main">
        <div className="container">
          {loading ? (
            <div className="loading-wrapper"><div className="spinner" /></div>
          ) : destinations.length === 0 ? (
            <div className="empty-state">
              <i className="fas fa-search empty-icon" />
              <h3>No destinations found</h3>
              <p>Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div className="destinations-grid">
              {destinations.map(dest => (
                <DestinationCard key={dest._id} dest={dest} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
