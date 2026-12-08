/* ============================================================
   DESTINATION DETAILS PAGE — JavaScript
   - Reads ?id= from URL
   - Fetches destination from API
   - Renders hero, gallery, description, attractions, tips, sidebar
   - Image gallery with lightbox
   ============================================================ */

document.addEventListener('DOMContentLoaded', async () => {
  AOS.init({ duration: 600, once: true, offset: 40 });

  const id = new URLSearchParams(window.location.search).get('id');

  if (!id) {
    showError();
    return;
  }

  try {
    const result = await destinationService.getById(id);
    const dest   = result.data;

    if (!dest) {
      showError();
      return;
    }

    renderPage(dest);
    document.title = `${dest.name}, ${dest.state} — TripMate`;

  } catch (err) {
    console.error('Details error:', err.message);
    showError();
  }
});


function renderPage(dest) {
  // ── Hero ──
  const heroBg = document.getElementById('hero-bg');
  if (heroBg) heroBg.style.backgroundImage = `url('${dest.image}')`;

  setTextById('hero-title',    dest.name);
  setTextById('breadcrumb-name', dest.name);
  setTextById('hero-category', dest.category);
  setTextById('hero-location', dest.location);
  setTextById('hero-season',   dest.bestTimeToVisit);
  setTextById('hero-budget',   formatBudget(dest.estimatedBudget) + ' per person');
  setTextById('hero-rating',   `${(dest.rating || 4.0).toFixed(1)} (${(dest.reviewCount || 0).toLocaleString('en-IN')} reviews)`);

  // ── Gallery ──
  const allImages = [dest.image, ...(dest.gallery || [])].filter(Boolean);
  const mainImg   = document.getElementById('gallery-main-img');
  const thumbsCon = document.getElementById('gallery-thumbs');
  const galleryMain = document.getElementById('gallery-main');

  if (mainImg) {
    mainImg.src = allImages[0];
    mainImg.alt = dest.name;
  }

  if (thumbsCon) {
    thumbsCon.innerHTML = allImages.map((src, i) => `
      <div class="gallery-thumb ${i === 0 ? 'active' : ''}" data-src="${src}" data-index="${i}">
        <img src="${src}" alt="${dest.name} photo ${i + 1}" loading="lazy" />
      </div>
    `).join('');

    // Thumb click
    thumbsCon.querySelectorAll('.gallery-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        if (mainImg) { mainImg.src = thumb.dataset.src; }
        thumbsCon.querySelectorAll('.gallery-thumb').forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });
  }

  // Lightbox on main image click
  if (galleryMain) {
    galleryMain.addEventListener('click', () => openLightbox(mainImg ? mainImg.src : allImages[0]));
  }

  // ── Sidebar info ──
  setTextById('info-location', dest.location);
  setTextById('info-category', dest.category);
  setTextById('info-state',    dest.state);
  setTextById('info-season',   dest.bestTimeToVisit);
  setTextById('info-budget',   formatBudget(dest.estimatedBudget) + ' per person');

  const starsEl = document.getElementById('info-stars');
  if (starsEl) {
    starsEl.innerHTML = `
      ${renderStars(dest.rating || 4.0)}
      <span class="rating-count">${(dest.rating || 4.0).toFixed(1)} (${(dest.reviewCount || 0).toLocaleString('en-IN')})</span>
    `;
  }

  // ── Description ──
  setTextById('details-description', dest.description);

  // ── Attractions ──
  const attrList = document.getElementById('attractions-list');
  if (attrList && dest.attractions) {
    attrList.innerHTML = dest.attractions.map((a) => `
      <div class="attraction-item">
        <i class="fas fa-check-circle"></i>
        <span>${a}</span>
      </div>
    `).join('');
  }

  // ── Travel Tips ──
  const tipsList = document.getElementById('tips-list');
  if (tipsList && dest.travelTips) {
    tipsList.innerHTML = dest.travelTips.map((tip, i) => `
      <div class="tip-item">
        <div class="tip-number">${i + 1}</div>
        <p class="tip-text">${tip}</p>
      </div>
    `).join('');
  }

  // ── Show page, hide loader ──
  document.getElementById('page-loading').style.display = 'none';
  document.getElementById('page-content').style.display = 'block';
}


// ── Lightbox ──
function openLightbox(src) {
  const lightbox = document.getElementById('lightbox');
  const img      = document.getElementById('lightbox-img');
  if (!lightbox || !img) return;
  img.src = src;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

(function setupLightbox() {
  document.addEventListener('DOMContentLoaded', () => {
    const lightbox = document.getElementById('lightbox');
    const closeBtn = document.getElementById('lightbox-close');
    if (!lightbox) return;

    const close = () => {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (closeBtn) closeBtn.addEventListener('click', close);
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  });
})();


// ── Error state ──
function showError() {
  document.getElementById('page-loading').style.display = 'none';
  const errEl = document.getElementById('page-error');
  if (errEl) { errEl.style.display = 'flex'; }
}

// ── Utility ──
function setTextById(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text || '';
}
