import apiFetch from './api';

const destinationService = {
  getAll: (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return apiFetch(`/destinations${query ? `?${query}` : ''}`);
  },
  getFeatured: () => apiFetch('/destinations/featured'),
  search:      (q) => apiFetch(`/destinations/search?q=${encodeURIComponent(q)}`),
  getById:     (id) => apiFetch(`/destinations/${id}`),
  getPackages: () => apiFetch('/packages'),
  getReviews:  () => apiFetch('/reviews'),
};

export default destinationService;
