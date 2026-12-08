/* ============================================================
   HOME PAGE — JavaScript
   - Loads featured destinations into Swiper carousel
   - Loads packages and reviews
   - Hero search bar
   - AOS + Swiper init
   ============================================================ */

document.addEventListener('DOMContentLoaded', async () => {

  // ── Init AOS ──
  AOS.init({ duration: 700, once: true, offset: 60 });

  // ── Animate hero background (subtle Ken Burns) ──
  const heroSection = document.querySelector('.hero');
  if (heroSection) {
    setTimeout(() => heroSection.classList.add('loaded'), 100);
  }

  // ── Load all three sections in parallel ──
  const [destResult, pkgResult, reviewResult] = await Promise.allSettled([
    loadFeaturedDestinations(),
    loadPackages(),
    loadReviews(),
  ]);

  // Log any failures without crashing the page
  if (destResult.status   === 'rejected') console.error('Destinations:', destResult.reason);
  if (pkgResult.status    === 'rejected') console.error('Packages:',     pkgResult.reason);
  if (reviewResult.status === 'rejected') console.error('Reviews:',       reviewResult.reason);

  // ── Hero search ──
  setupHeroSearch();
});


/* ── FEATURED DESTINATIONS (Swiper) ── */
async function loadFeaturedDestinations() {
  const wrapper = document.getElementById('destinations-swiper-wrapper');
  if (!wrapper) return;

  try {
    const result = await destinationService.getFeatured();
    const destinations = result.data;

    if (!destinations || destinations.length === 0) {
      wrapper.innerHTML = `<div class="swiper-slide"><div class="empty-state"><i class="fas fa-map-marked-alt empty-icon"></i><h3>No destinations yet</h3><p>Check back soon!</p></div></div>`;
      return;
    }

    wrapper.innerHTML = destinations
      .map((dest) => `<div class="swiper-slide">${renderDestinationCard(dest, '')}</div>`)
      .join('');

    // Init Swiper after cards are injected
    new Swiper('.destinations-swiper', {
      slidesPerView: 'auto',
      spaceBetween: 24,
      grabCursor: true,
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: {
        0:    { slidesPerView: 1 },
        540:  { slidesPerView: 2 },
        900:  { slidesPerView: 3 },
        1200: { slidesPerView: 3 },
      },
    });

  } catch (err) {
    wrapper.innerHTML = `<div class="swiper-slide"><div class="empty-state"><span class="empty-icon">⚠️</span><h3>Couldn't load destinations</h3><p>Make sure the backend server is running.</p></div></div>`;
    throw err;
  }
}


/* ── PACKAGES ── */
async function loadPackages() {
  const grid = document.getElementById('packages-grid');
  if (!grid) return;

  try {
    const result = await destinationService.getPackages();
    const packages = result.data;

    if (!packages || packages.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-suitcase empty-icon"></i><h3>No packages yet</h3></div>`;
      return;
    }

    grid.innerHTML = packages.map(renderPackageCard).join('');

  } catch (err) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">⚠️</span><h3>Couldn't load packages</h3><p>Backend not reachable.</p></div>`;
    throw err;
  }
}

function renderPackageCard(pkg) {
  const imgSrc = pkg.image || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80';
  const includes = (pkg.includes || []).slice(0, 4).map((i) => `<span>${i}</span>`).join('');

  return `
    <article class="package-card">
      <div class="package-img">
        <img src="${imgSrc}" alt="${pkg.name}" loading="lazy"
          onerror="this.src='https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&q=80'" />
        <span class="package-duration"><i class="fas fa-clock"></i> ${pkg.duration}</span>
      </div>
      <div class="package-body">
        <div class="package-destination">
          <i class="fas fa-map-marker-alt"></i> ${pkg.destination}
        </div>
        <h3 class="package-name">${pkg.name}</h3>
        <div class="package-includes">${includes}</div>
        <div class="package-footer">
          <div>
            <div class="package-price-label">Starting from</div>
            <div class="package-price">₹${Number(pkg.estimatedCost).toLocaleString('en-IN')} <sub>/ person</sub></div>
          </div>
          <a href="pages/explore.html" class="btn btn-primary btn-sm">
            Book Now <i class="fas fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}


/* ── REVIEWS ── */
async function loadReviews() {
  const grid = document.getElementById('reviews-grid');
  if (!grid) return;

  try {
    const result = await destinationService.getReviews();
    const reviews = result.data;

    if (!reviews || reviews.length === 0) {
      grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><i class="fas fa-comments empty-icon"></i><h3>No reviews yet</h3></div>`;
      return;
    }

    grid.innerHTML = reviews.map(renderReviewCard).join('');

  } catch (err) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><span class="empty-icon">⚠️</span><h3>Couldn't load reviews</h3></div>`;
    throw err;
  }
}

function renderReviewCard(review) {
  const stars = renderStars(review.rating);
  const avatarSrc = review.userAvatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(review.userName)}&background=1A4A7A&color=fff&size=100`;

  return `
    <article class="review-card">
      <div class="review-header">
        <img class="review-avatar" src="${avatarSrc}" alt="${review.userName}"
          onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(review.userName)}&background=1A4A7A&color=fff&size=100'" />
        <div>
          <div class="review-author-name">${review.userName}</div>
          <div class="review-destination">${review.destination || 'India'}</div>
        </div>
      </div>
      <div class="review-stars">${stars}</div>
      <p class="review-text">${review.comment}</p>
    </article>
  `;
}


/* ── HERO SEARCH ── */
function setupHeroSearch() {
  const input  = document.getElementById('hero-search-input');
  const button = document.getElementById('hero-search-btn');

  if (!input || !button) return;

  const navigate = () => {
    const q = input.value.trim();
    if (q) {
      window.location.href = `pages/explore.html?search=${encodeURIComponent(q)}`;
    } else {
      window.location.href = 'pages/explore.html';
    }
  };

  button.addEventListener('click', navigate);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') navigate();
  });
}
