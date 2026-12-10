const BASE_URL = import.meta.env.PROD
  ? 'https://tripmate-kb36.onrender.com/api'
  : '/api';

async function apiFetch(endpoint, options = {}) {
  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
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

export default apiFetch;
