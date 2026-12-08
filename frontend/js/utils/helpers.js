/* ============================================================
   HELPERS — Shared utility functions
   ============================================================ */

/** Format an INR budget range, e.g. "₹8,000 – ₹20,000" */
function formatBudget(budget) {
  if (!budget) return 'N/A';
  const fmt = (n) => '₹' + Number(n).toLocaleString('en-IN');
  return `${fmt(budget.min)} – ${fmt(budget.max)}`;
}

/** Render N filled/empty stars as HTML */
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  let html = '';
  for (let i = 0; i < full;  i++) html += '<i class="fas fa-star"></i>';
  if (half)                        html += '<i class="fas fa-star-half-alt"></i>';
  for (let i = 0; i < empty; i++) html += '<i class="far fa-star"></i>';
  return html;
}

/** Build a URL query string from an object, skipping empty values */
function buildQuery(params) {
  const qs = new URLSearchParams();
  Object.entries(params).forEach(([key, val]) => {
    if (val !== '' && val !== null && val !== undefined) qs.set(key, val);
  });
  const str = qs.toString();
  return str ? `?${str}` : '';
}

/** Debounce: delay calling fn until after `wait` ms of no calls */
function debounce(fn, wait = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

/** Show a brief toast notification */
function showToast(message, type = 'success') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
  container.appendChild(toast);

  // Trigger animation
  requestAnimationFrame(() => {
    requestAnimationFrame(() => toast.classList.add('show'));
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

/** Scroll the page smoothly to an element */
function scrollToEl(selector) {
  const el = document.querySelector(selector);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
