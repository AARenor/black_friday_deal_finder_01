// State, accessibility and interactions for the offline Priceproof board.
const [{ deals, sources, checkedAt, comparisons = [] }, logic] = await Promise.all([
  import('./data.js'),
  import('./logic.js'),
]);
const { enrich, filterDeals, cardHtml, detailHtml, comparisonHtml, sourceHtml, escapeHtml, checkedLabel, money, quoteOf } = logic;
const $ = (selector) => document.querySelector(selector);

const all = enrich(deals.map((deal) => ({ ...deal, checked: checkedAt })));
const byId = new Map(all.map((deal) => [deal.id, deal]));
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
const categories = [...new Set(all.map((deal) => deal.category))].sort();
const stores = [...new Set(all.map((deal) => deal.store))].sort();
const saved = new Set(readSaved());
const state = { query: '', category: 'all', store: 'all', minimum: 0, quick: 'all', sort: 'score', saved };

function readSaved() {
  try {
    const value = JSON.parse(localStorage.getItem('priceproof-saved-v1') ?? '[]');
    return Array.isArray(value) ? value.filter((id) => typeof id === 'string').slice(0, 100) : [];
  } catch {
    return [];
  }
}

function writeSaved() {
  try { localStorage.setItem('priceproof-saved-v1', JSON.stringify([...saved])); } catch { /* Storage is optional. */ }
}

function fillSelect(select, values) {
  select.insertAdjacentHTML('beforeend', values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join(''));
}

function readAddress() {
  const params = new URLSearchParams(location.search);
  const query = params.get('q');
  if (query !== null) state.query = query.slice(0, 80);
  if (categories.includes(params.get('category'))) state.category = params.get('category');
  if (stores.includes(params.get('store'))) state.store = params.get('store');
  const minimum = Number(params.get('min'));
  if ([0, 20, 30, 40, 50].includes(minimum)) state.minimum = minimum;
  if (['all', 'low', 'forty', 'under', 'saved'].includes(params.get('quick'))) state.quick = params.get('quick');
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
  $('#saved-filter').classList.toggle('on', state.quick === 'saved');
  $('#saved-filter').setAttribute('aria-pressed', String(state.quick === 'saved'));
  $('#saved-count').textContent = String(saved.size);
}

function renderChips() {
  const labels = {
    query: state.query ? `Search: ${state.query}` : '',
    category: state.category !== 'all' ? state.category : '',
    store: state.store !== 'all' ? state.store : '',
    min: state.minimum ? `${state.minimum}%+ off` : '',
    quick: { low: 'Verified lows', forty: '40%+ off', under: 'Under $100', saved: 'Saved offers', all: '' }[state.quick],
  };
  activeFilters.innerHTML = Object.entries(labels)
    .filter(([, label]) => label)
    .map(([key, label]) => `<span class="filter-chip">${escapeHtml(label)}<button type="button" data-clear="${key}" aria-label="Clear ${escapeHtml(label)}">×</button></span>`)
    .join('');
}

function renderComparisons() {
  $('#comparison-grid').innerHTML = comparisons.map((comparison) => comparisonHtml(comparison, byId, checkedAt, sources)).join('');
  $('#compare-caption').textContent = `${comparisons.length} exact ${comparisons.length === 1 ? 'matchup' : 'matchups'} · same model, same check time`;
}

// One fully assembled receipt: product, two prices, the printed source line,
// verdict and check time. This is the first thing a shopper reads on the page.
function renderProof() {
  const featured = all.filter((deal) => quoteOf(deal)).sort((a, b) => b.score - a.score || b.discount - a.discount)[0] ?? all[0];
  const source = sources[featured.source];
  $('#proof-index').textContent = `RECEIPT ${String(all.indexOf(featured) + 1).padStart(2, '0')} / ${all.length} · ${featured.verdict.toUpperCase()}`;
  $('#proof-product').textContent = featured.product;
  $('#proof-store').textContent = `${featured.store} · ${featured.category}`;
  $('#proof-price').textContent = `${money(featured.price)} → ${money(featured.was)}`;
  $('#proof-math').textContent = `−${featured.discount}% · save ${money(featured.saving)} · score ${featured.score}/99`;
  $('#proof-quote').textContent = `“${quoteOf(featured) ?? featured.signal}”`;
  const sourceLink = $('#proof-source');
  sourceLink.textContent = `${source.name} · ${source.date} ↗`;
  sourceLink.href = source.url;
  const time = $('#proof-time');
  time.textContent = checkedLabel(featured.checked);
  time.dateTime = featured.checked;
  $('#proof-verdict').textContent = featured.verdict;
  $('#proof-signal').textContent = featured.signal;
  const shop = $('#proof-shop');
  shop.textContent = `Shop at ${featured.store} ↗`;
  shop.href = featured.url;
  $('#proof-detail').dataset.proof = featured.id;
}

function render() {
  const visible = filterDeals(all, state);
  grid.innerHTML = visible.map((deal) => cardHtml(deal, checkedAt, sources, all, saved)).join('');
  empty.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  const storeCount = new Set(visible.map((deal) => deal.store)).size;
  const sortNames = { score: 'evidence score', discount: 'biggest discount', 'price-low': 'lowest price', 'price-high': 'highest price', saving: 'dollars saved' };
  resultLine.textContent = `Showing ${visible.length} of ${all.length} offers · ${storeCount} ${storeCount === 1 ? 'store' : 'stores'} · sorted by ${sortNames[state.sort]}`;
  renderChips();
  syncControls();
  writeAddress();
}

function resetFilters() {
  Object.assign(state, { query: '', category: 'all', store: 'all', minimum: 0, quick: 'all', sort: 'score' });
  render();
}

function openDetail(id) {
  const deal = byId.get(id);
  if (!deal) return;
  detailBody.innerHTML = detailHtml(deal, checkedAt, sources, all);
  $('#detail-close').addEventListener('click', () => dialog.close());
  dialog.showModal();
}

function openComparison(id) {
  const deal = byId.get(id);
  const comparison = comparisons.find((item) => item.offers.includes(id));
  if (!deal || !comparison) return;
  const panel = document.querySelector(`[data-comparison="${escapeHtml(comparison.id)}"]`);
  if (panel) {
    panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    panel.classList.add('attention');
    setTimeout(() => panel.classList.remove('attention'), 1200);
  }
}

function toggleSaved(id) {
  if (!byId.has(id)) return;
  if (saved.has(id)) saved.delete(id); else saved.add(id);
  writeSaved();
  render();
}

function init() {
  fillSelect(categorySelect, categories);
  fillSelect(storeSelect, stores);
  readAddress();
  const jump = new URLSearchParams(location.search).get('jump');
  $('#stat-deals').textContent = String(all.length);
  $('#stat-stores').textContent = String(stores.length);
  $('#stat-lows').textContent = String(all.filter((deal) => deal.low).length);
  $('#stat-compares').textContent = String(comparisons.length);
  $('#top-count').textContent = `${all.length} checked offers`;
  $('#method-time').textContent = checkedLabel(checkedAt);
  $('#top-time').textContent = checkedLabel(checkedAt, true);
  $('#source-list').innerHTML = sourceHtml(sources);
  renderProof();
  renderComparisons();
  render();

  if (['finder', 'board', 'compare', 'method'].includes(jump)) {
    requestAnimationFrame(() => document.getElementById(jump)?.scrollIntoView({ block: 'start' }));
  }

  queryInput.addEventListener('input', (event) => { state.query = event.target.value; render(); });
  categorySelect.addEventListener('change', (event) => { state.category = event.target.value; render(); });
  storeSelect.addEventListener('change', (event) => { state.store = event.target.value; render(); });
  minimumSelect.addEventListener('change', (event) => { state.minimum = Number(event.target.value); render(); });
  sortSelect.addEventListener('change', (event) => { state.sort = event.target.value; render(); });
  document.querySelectorAll('[data-quick]').forEach((button) => button.addEventListener('click', () => {
    state.quick = state.quick === button.dataset.quick ? 'all' : button.dataset.quick;
    render();
  }));
  $('#saved-filter').addEventListener('click', () => { state.quick = state.quick === 'saved' ? 'all' : 'saved'; render(); });
  $('#reset').addEventListener('click', resetFilters);
  $('#empty-reset').addEventListener('click', resetFilters);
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
    const detail = event.target.closest('[data-detail]');
    const compare = event.target.closest('[data-compare]');
    const save = event.target.closest('[data-save]');
    if (detail) openDetail(detail.dataset.detail);
    else if (compare) openComparison(compare.dataset.compare);
    else if (save) toggleSaved(save.dataset.save);
  });
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
  document.querySelector('#proof-detail').addEventListener('click', (event) => openDetail(event.currentTarget.dataset.proof));
}

init();
