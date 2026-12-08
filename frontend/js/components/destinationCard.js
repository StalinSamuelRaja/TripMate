/* ============================================================
   DESTINATION CARD COMPONENT
   Returns an HTML string for a destination card.
   Used by both home.js (swiper) and explore.js (grid).
   ============================================================ */

/**
 * @param {Object} dest  - Destination document from MongoDB
 * @param {string} basePath - Relative path prefix to pages/ (e.g. '' or '../')
 * @returns {string} HTML string
 */
function renderDestinationCard(dest, basePath = '') {
  const budget  = formatBudget(dest.estimatedBudget);
  const stars   = renderStars(dest.rating || 4.0);
  const imgSrc  = dest.image || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80';
  const detailsUrl = `${basePath}pages/destination-details.html?id=${dest._id}`;

  return `
    <article class="destination-card" data-id="${dest._id}">
      <div class="card-image-wrapper">
        <img
          src="${imgSrc}"
          alt="${dest.name}, ${dest.state}"
          loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80'"
        />
        <div class="card-gradient"></div>
        <span class="card-category">${dest.category}</span>
        <div class="card-rating">
          <i class="fas fa-star"></i>
          <span>${(dest.rating || 4.0).toFixed(1)}</span>
        </div>
      </div>

      <div class="card-body">
        <div class="card-location">
          <i class="fas fa-map-marker-alt"></i>
          <span>${dest.state}</span>
        </div>
        <h3 class="card-name">${dest.name}</h3>
        <p class="card-desc">${dest.shortDescription || dest.description}</p>

        <div class="card-meta">
          <div class="card-meta-item">
            <i class="fas fa-calendar-alt"></i>
            <span>${dest.bestTimeToVisit || 'Year round'}</span>
          </div>
        </div>

        <div class="card-footer">
          <div class="card-budget">
            <span>Budget / person</span>
            <strong>${budget}</strong>
          </div>
          <a href="${detailsUrl}" class="btn btn-primary btn-sm">
            View Details <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}
