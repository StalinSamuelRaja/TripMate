/* ============================================================
   DESTINATION SERVICE — All API calls for destinations
   ============================================================ */

const destinationService = {

  /** Fetch all destinations with optional filters */
  async getAll(params = {}) {
    const query = buildQuery(params);
    const { data, error } = await apiFetch(`/destinations${query}`);
    if (error) throw new Error(error);
    return data;
  },

  /** Fetch featured destinations for the home page slider */
  async getFeatured() {
    const { data, error } = await apiFetch('/destinations/featured');
    if (error) throw new Error(error);
    return data;
  },

  /** Search destinations by name / state */
  async search(query) {
    const { data, error } = await apiFetch(`/destinations/search?q=${encodeURIComponent(query)}`);
    if (error) throw new Error(error);
    return data;
  },

  /** Get a single destination by ID */
  async getById(id) {
    const { data, error } = await apiFetch(`/destinations/${id}`);
    if (error) throw new Error(error);
    return data;
  },

  /** Fetch featured packages */
  async getPackages() {
    const { data, error } = await apiFetch('/packages');
    if (error) throw new Error(error);
    return data;
  },

  /** Fetch featured reviews */
  async getReviews() {
    const { data, error } = await apiFetch('/reviews');
    if (error) throw new Error(error);
    return data;
  },
};
