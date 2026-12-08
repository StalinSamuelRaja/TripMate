/* ============================================================
   API CONFIG
   Central place for the backend base URL.
   Change BASE_URL if the backend runs on a different port or host.
   ============================================================ */

const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
};

/**
 * Generic fetch wrapper.
 * Returns { data, error } so callers never have to try/catch themselves.
 */
async function apiFetch(endpoint, options = {}) {
  try {
    const url = `${API_CONFIG.BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return { data: null, error: err.message || `HTTP ${response.status}` };
    }

    const json = await response.json();
    return { data: json, error: null };
  } catch (err) {
    console.error('API error:', err.message);
    return { data: null, error: err.message };
  }
}
