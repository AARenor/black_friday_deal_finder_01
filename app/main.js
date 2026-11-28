// Wires the controls to the deal data. The filters are also deep-linkable so
// every screenshot of a filtered board is reproducible from its address.
const { deals, sources, checkedAt } = await import('./data.js');
const {
  enrich, filterDeals, cardHtml, detailHtml, sourceHtml,
} = await import('./logic.js');
const $ = (selector) => document.querySelector(selector);

const all = enrich(deals.map((deal) => ({ ...deal, checked: checkedAt })));

const grid = $('#deal-grid');
const empty = $('#empty');
const resultLine = $('#result-line');
const activeFilters = $('#active-filters');
const queryInput = $('#q');
const categorySelect = $('#category');
const storeSelect = $('#store');
const minimumSelect = $('#minimum');
const sortSelect = $('#sort');
const dialog = $('#detail-dialog');
const detailBody = $('#detail-body');

const state = { query: '', category: 'all', store: 'all', minimum: 0, quick: 'all', sort: 'score' };
const categories = [...new Set(all.map((deal) => deal.category))].sort();
const stores = [...new Set(all.map((deal) => deal.store))].sort();

function fillSelect(select, values) {
  select.insertAdjacentHTML('beforeend', values.map((value) => `<option value="${value}">${value}</option>`).join(''));
}

function readAddress() {
  const params = new URLSearchParams(location.search);
  const query = params.get('q');
  if (query !== null) state.query = query.slice(0, 80);
  if (categories.includes(params.get('category'))) state.category = params.get('category');
  if (stores.includes(params.get('store'))) state.store = params.get('store');
  const minimum = Number(params.get('min'));
  if ([0, 20, 30, 40, 50].includes(minimum)) state.minimum = minimum;
  if (['low', 'forty', 'under'].includes(params.get('quick'))) state.quick = params.get('quick');
  if (['score', 'discount', 'price-low', 'price-high', 'saving'].includes(params.get('sort'))) state.sort = params.get('sort');
}

function writeAddress() {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.category !== 'all') params.set('category', state.category);
  if (state.store !== 'all') params.set('store', state.store);
  if (state.minimum) params.set('min', String(state.minimum));
  if (state.quick !== 'all') params.set('quick', state.quick);
  if (state.sort !== 'score') params.set('sort', state.sort);
  const search = params.toString();
  history.replaceState(null, '', `${location.pathname}${search ? `?${search}` : ''}${location.hash}`);
}

function syncControls() {
  queryInput.value = state.query;
  categorySelect.value = state.category;
  storeSelect.value = state.store;
  minimumSelect.value = String(state.minimum);
  sortSelect.value = state.sort;
  document.querySelectorAll('[data-quick]').forEach((button) => {
    const on = button.dataset.quick === state.quick;
    button.classList.toggle('on', on);
    button.setAttribute('aria-pressed', String(on));
  });
}

function renderChips() {
  const labels = {
    query: state.query ? `Search: ${state.query}` : '',
    category: state.category !== 'all' ? state.category : '',
    store: state.store !== 'all' ? state.store : '',
    min: state.minimum ? `${state.minimum}%+ off` : '',
    quick: { low: 'Verified lows', forty: '40%+ off', under: 'Under $100', all: '' }[state.quick],
  };
  activeFilters.innerHTML = Object.entries(labels)
    .filter(([, label]) => label)
    .map(([key, label]) => `<span class="filter-chip">${label}<button type="button" data-clear="${key}" aria-label="Clear ${label}">×</button></span>`)
    .join('');
}

function render() {
  const visible = filterDeals(all, state);
  grid.innerHTML = visible.map((deal) => cardHtml(deal, checkedAt, sources)).join('');
  empty.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  const storeCount = new Set(visible.map((deal) => deal.store)).size;
  const sortNames = { score: 'deal score', discount: 'biggest discount', 'price-low': 'lowest price', 'price-high': 'highest price', saving: 'dollars saved' };
  resultLine.textContent = `Showing ${visible.length} of ${all.length} offers · ${storeCount} ${storeCount === 1 ? 'store' : 'stores'} · sorted by ${sortNames[state.sort]}`;
  renderChips();
  syncControls();
  writeAddress();
}

function openDetail(id) {
  const deal = all.find((item) => item.id === id);
  if (!deal) return;
  detailBody.innerHTML = detailHtml(deal, checkedAt, sources, all);
  $('#detail-close').addEventListener('click', () => dialog.close());
  dialog.showModal();
}

function init() {
  fillSelect(categorySelect, categories);
  fillSelect(storeSelect, stores);
  readAddress();
  $('#stat-deals').textContent = String(all.length);
  $('#stat-stores').textContent = String(stores.length);
  $('#stat-lows').textContent = String(all.filter((deal) => deal.low).length);
  $('#stat-avg').textContent = `${Math.round(all.reduce((sum, deal) => sum + deal.discount, 0) / all.length)}%`;
  $('#top-count').textContent = `${all.length} checked offers`;
  $('#source-list').innerHTML = sourceHtml(sources);
  render();
  const jump = new URLSearchParams(location.search).get('jump');
  if (jump === 'board' || jump === 'method' || jump === 'more') {
    const target = jump === 'more' ? grid.children[7] : document.getElementById(jump === 'board' ? 'deals' : 'method');
    if (target) requestAnimationFrame(() => {
      const top = target.getBoundingClientRect().top + window.scrollY - 6;
      window.scrollTo(0, Math.max(0, top));
    });
  }

  queryInput.addEventListener('input', (event) => { state.query = event.target.value; render(); });
  categorySelect.addEventListener('change', (event) => { state.category = event.target.value; render(); });
  storeSelect.addEventListener('change', (event) => { state.store = event.target.value; render(); });
  minimumSelect.addEventListener('change', (event) => { state.minimum = Number(event.target.value); render(); });
  sortSelect.addEventListener('change', (event) => { state.sort = event.target.value; render(); });

  document.querySelectorAll('[data-quick]').forEach((button) => {
    button.addEventListener('click', () => {
      state.quick = state.quick === button.dataset.quick ? 'all' : button.dataset.quick;
      render();
    });
  });

  $('#reset').addEventListener('click', () => {
    Object.assign(state, { query: '', category: 'all', store: 'all', minimum: 0, quick: 'all', sort: 'score' });
    render();
  });

  activeFilters.addEventListener('click', (event) => {
    const button = event.target.closest('[data-clear]');
    if (!button) return;
    const key = button.dataset.clear;
    if (key === 'query') state.query = '';
    if (key === 'category') state.category = 'all';
    if (key === 'store') state.store = 'all';
    if (key === 'min') state.minimum = 0;
    if (key === 'quick') state.quick = 'all';
    render();
  });

  grid.addEventListener('click', (event) => {
    const button = event.target.closest('[data-detail]');
    if (button) openDetail(button.dataset.detail);
  });

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

init();
