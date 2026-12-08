/* ============================================================
   EXPLORE PAGE — JavaScript
   - Load destinations from API with filters, search, sort
   - Category pill UI synced to select filter
   - Pagination via "Load More"
   - URL query param support (search, category from home page)
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({ duration: 600, once: true, offset: 40 });
  initExplorePage();
});

// ── State ──
const state = {
  search:   '',
  category: '',
  state:    '',
  sort:     '',
  page:     1,
  limit:    9,
  total:    0,
  pages:    1,
  loading:  false,
};

// ── DOM refs ──
let grid, loadingState, loadMoreWrapper, loadMoreBtn, loadMoreInfo, resultsCount;

function initExplorePage() {
  grid           = document.getElementById('destinations-grid');
  loadingState   = document.getElementById('loading-state');
  loadMoreWrapper = document.getElementById('load-more-wrapper');
  loadMoreBtn     = document.getElementById('load-more-btn');
  loadMoreInfo    = document.getElementById('load-more-info');
  resultsCount    = document.getElementById('results-count');

  readURLParams();
  syncFilterUIToState();
  bindEvents();
  fetchDestinations(false); // initial load
}

// ── Read URL query params (from home page search / category links) ──
function readURLParams() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('search'))   state.search   = params.get('search');
  if (params.get('category')) state.category = params.get('category');
}

// ── Sync UI controls to current state ──
function syncFilterUIToState() {
  const searchInput    = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const stateFilter    = document.getElementById('state-filter');
  const sortFilter     = document.getElementById('sort-filter');

  if (searchInput)    searchInput.value    = state.search;
  if (categoryFilter) categoryFilter.value = state.category;
  if (stateFilter)    stateFilter.value    = state.state;
  if (sortFilter)     sortFilter.value     = state.sort;

  // Sync category pills
  document.querySelectorAll('.category-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.category === state.category);
  });

  updateClearFiltersVisibility();
}

// ── Bind events ──
function bindEvents() {
  const searchInput    = document.getElementById('search-input');
  const clearSearch    = document.getElementById('clear-search');
  const categoryFilter = document.getElementById('category-filter');
  const stateFilter    = document.getElementById('state-filter');
  const sortFilter     = document.getElementById('sort-filter');
  const clearFilters   = document.getElementById('clear-filters');

  // Debounced search
  if (searchInput) {
    searchInput.addEventListener('input', debounce((e) => {
      state.search = e.target.value.trim();
      const clearBtn = document.getElementById('clear-search');
      if (clearBtn) clearBtn.style.display = state.search ? 'block' : 'none';
      resetAndFetch();
    }, 350));
  }

  if (clearSearch) {
    clearSearch.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      clearSearch.style.display = 'none';
      state.search = '';
      resetAndFetch();
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener('change', (e) => {
      state.category = e.target.value;
      syncPills();
      resetAndFetch();
    });
  }

  if (stateFilter) {
    stateFilter.addEventListener('change', (e) => {
      state.state = e.target.value;
      resetAndFetch();
    });
  }

  if (sortFilter) {
    sortFilter.addEventListener('change', (e) => {
      state.sort = e.target.value;
      resetAndFetch();
    });
  }

  if (clearFilters) {
    clearFilters.addEventListener('click', clearAllFilters);
  }

  // Category pills
  document.querySelectorAll('.category-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.category = pill.dataset.category;
      const catFilter = document.getElementById('category-filter');
      if (catFilter) catFilter.value = state.category;
      syncPills();
      resetAndFetch();
    });
  });

  // Load More
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      if (state.page < state.pages) {
        state.page++;
        fetchDestinations(true); // append
      }
    });
  }
}

// ── Sync category pills to current state.category ──
function syncPills() {
  document.querySelectorAll('.category-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.category === state.category);
  });
  updateClearFiltersVisibility();
}

// ── Show/hide clear filters button ──
function updateClearFiltersVisibility() {
  const btn = document.getElementById('clear-filters');
  if (!btn) return;
  const hasFilters = state.search || state.category || state.state || state.sort;
  btn.classList.toggle('visible', !!hasFilters);
}

// ── Clear all filters ──
function clearAllFilters() {
  state.search = state.category = state.state = state.sort = '';
  const searchInput    = document.getElementById('search-input');
  const categoryFilter = document.getElementById('category-filter');
  const stateFilter    = document.getElementById('state-filter');
  const sortFilter     = document.getElementById('sort-filter');
  const clearSearch    = document.getElementById('clear-search');

  if (searchInput)    searchInput.value    = '';
  if (categoryFilter) categoryFilter.value = '';
  if (stateFilter)    stateFilter.value    = '';
  if (sortFilter)     sortFilter.value     = '';
  if (clearSearch)    clearSearch.style.display = 'none';
  syncPills();
  resetAndFetch();
}

// ── Reset page and fetch ──
function resetAndFetch() {
  state.page = 1;
  fetchDestinations(false);
}

// ── Fetch destinations from API ──
async function fetchDestinations(append = false) {
  if (state.loading) return;
  state.loading = true;

  if (!append) {
    showLoading();
  } else {
    setLoadMoreLoading(true);
  }

  try {
    const result = await destinationService.getAll({
      search:   state.search,
      category: state.category,
      state:    state.state,
      sort:     state.sort,
      page:     state.page,
      limit:    state.limit,
    });

    state.total = result.pagination.total;
    state.pages = result.pagination.pages;

    updateResultsCount();
    renderCards(result.data, append);
    updateLoadMore();

  } catch (err) {
    if (!append) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <i class="fas fa-exclamation-circle empty-icon"></i>
          <h3>Couldn't connect to server</h3>
          <p>Make sure the backend is running on port 5000.</p>
        </div>`;
    }
    console.error('Fetch destinations error:', err.message);
  } finally {
    state.loading = false;
    setLoadMoreLoading(false);
  }
}

// ── Render cards ──
function renderCards(destinations, append) {
  if (!append) {
    // Remove loading state
    if (loadingState) loadingState.remove();
    grid.innerHTML = '';
  }

  if (!destinations || destinations.length === 0) {
    if (!append) {
      grid.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1;">
          <i class="fas fa-search empty-icon"></i>
          <h3>No destinations found</h3>
          <p>Try adjusting your search or clearing some filters.</p>
          <button class="btn btn-outline" onclick="clearAllFilters()" style="margin-top:16px;">
            <i class="fas fa-times"></i> Clear Filters
          </button>
        </div>`;
    }
    return;
  }

  const fragment = document.createDocumentFragment();
  destinations.forEach((dest) => {
    const div = document.createElement('div');
    div.innerHTML = renderDestinationCard(dest, '../');
    const card = div.firstElementChild;
    fragment.appendChild(card);
  });
  grid.appendChild(fragment);
}

// ── Loading state ──
function showLoading() {
  grid.innerHTML = `
    <div class="loading-wrapper" style="grid-column:1/-1;">
      <div class="spinner"></div>
      <span>Loading destinations…</span>
    </div>`;
}

// ── Results count ──
function updateResultsCount() {
  if (resultsCount) resultsCount.textContent = state.total;
}

// ── Load More button ──
function updateLoadMore() {
  if (!loadMoreWrapper || !loadMoreBtn || !loadMoreInfo) return;

  const hasMore = state.page < state.pages;
  loadMoreWrapper.style.display = hasMore ? 'block' : 'none';

  const shown = Math.min(state.page * state.limit, state.total);
  loadMoreInfo.textContent = `Showing ${shown} of ${state.total} destinations`;
}

function setLoadMoreLoading(loading) {
  if (!loadMoreBtn) return;
  loadMoreBtn.disabled = loading;
  loadMoreBtn.innerHTML = loading
    ? '<span class="spinner" style="width:18px;height:18px;border-width:2px;"></span> Loading…'
    : '<i class="fas fa-plus"></i> Load More Destinations';
}
