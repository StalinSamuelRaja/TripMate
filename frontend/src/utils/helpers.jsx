import React from 'react';

export function formatBudget(budget) {
  if (!budget) return '—';
  const fmt = (n) => `₹${n.toLocaleString('en-IN')}`;
  return `${fmt(budget.min)} – ${fmt(budget.max)}`;
}

export function renderStars(rating = 0) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return (
    <>
      {[...Array(full)].map((_, i)  => <i key={`f${i}`} className="fas fa-star" />)}
      {half ? <i key="h" className="fas fa-star-half-alt" /> : null}
      {[...Array(empty)].map((_, i) => <i key={`e${i}`} className="far fa-star" />)}
    </>
  );
}

export function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}
