const { deals, storeColors } = await import('./deals.js');

const grid = document.querySelector('#deal-grid');
const emptyState = document.querySelector('#empty-state');
const resultCount = document.querySelector('#result-count');
const searchInput = document.querySelector('#search');
const categorySelect = document.querySelector('#category');
const storeSelect = document.querySelector('#store');
const discountSelect = document.querySelector('#discount');
const sortSelect = document.querySelector('#sort');
const activeFilters = document.querySelector('#active-filters');
const dialog = document.querySelector('#deal-dialog');
const dialogContent = document.querySelector('#dialog-content');

const categories = [...new Set(deals.map((deal) => deal.category))].sort();
const stores = [...new Set(deals.map((deal) => deal.store))].sort();
const products = new Set(deals.map((deal) => deal.family)).size;
const newLows = deals.filter((deal) => deal.verdict === 'New low').length;
const state = { query: '', category: 'all', store: 'all', discount: 0, quick: 'all', sort: 'best' };

const money = (value) => value % 1 === 0 ? `$${value}` : `$${value.toFixed(2)}`;
const discountOf = (deal) => Math.round((deal.was - deal.price) / deal.was * 100);
const savingOf = (deal) => deal.was - deal.price;
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const checkedLabel = (deal) => new Intl.DateTimeFormat('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' }).format(new Date(deal.checked)).toUpperCase() + ' UTC';

const iconPaths = {
  audio: '<path d="M4 14v-3a8 8 0 0 1 16 0v3"></path><rect x="3" y="12" width="4" height="8" rx="2"></rect><rect x="17" y="12" width="4" height="8" rx="2"></rect>',
  tools: '<path d="M5 4h5v6H5zM10 7h9v4h-9M14 11l4 8M4 20h8M6 4V2M9 4V2"></path>',
  home: '<path d="M3 11 12 3l9 8M5 10v10h14V10"></path><circle cx="12" cy="15" r="3"></circle><path d="M12 12v6M9 15h6"></path>',
  wearable: '<rect x="6" y="6" width="12" height="12" rx="3"></rect><path d="M9 6V2h6v4M9 18v4h6v-4M12 9v3l2 1"></path>',
  tv: '<rect x="3" y="5" width="18" height="13" rx="2"></rect><path d="M8 22h8M12 18v4"></path>',
  computing: '<rect x="4" y="3" width="16" height="13" rx="2"></rect><path d="M2 20h20M9 16l-1 4M15 16l1 4"></path>',
  kitchen: '<path d="M5 8h12v7a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5zM17 10h2a3 3 0 0 1 0 6h-2M8 3v2M12 2v3M16 3v2"></path>',
  fashion: '<path d="M4 5h5l3 5 3-5h5v6l-3 3v7H7v-7l-3-3zM9 14h6"></path>',
  gaming: '<path d="M7 7h10a4 4 0 0 1 4 4l1 5a3 3 0 0 1-5 2l-2-2H9l-2 2a3 3 0 0 1-5-2l1-5a4 4 0 0 1 4-4zM7 10v5M4.5 12.5h5M16 11h.1M18 14h.1"></path>'
};
const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] ?? iconPaths.home}</svg>`;
const verdictStyle = (verdict) => ({
  'New low': ['#d8ff43', '#171914'],
  'Strong': ['#dcebd7', '#285332'],
  'Routine': ['#e9e7df', '#585c53'],
  'Bundle value': ['#dfe5ff', '#29439a']
}[verdict] ?? ['#e9e7df', '#585c53']);

function fillSelect(select, values, allLabel) {
  select.insertAdjacentHTML('beforeend', values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join(''));
  select.firstElementChild.textContent = allLabel;
}

function readUrlState() {
  const params = new URLSearchParams(location.search);
  if (params.has('q')) state.query = params.get('q');
  if (categories.includes(params.get('category'))) state.category = params.get('category');
  if (stores.includes(params.get('store'))) state.store = params.get('store');
  if (params.has('min')) state.discount = Math.max(0, Number(params.get('min')) || 0);
  if (['all', 'low', 'forty', 'under'].includes(params.get('quick'))) state.quick = params.get('quick');
  if (['best', 'discount', 'price-asc', 'price-desc'].includes(params.get('sort'))) state.sort = params.get('sort');
}

function syncControls() {
  searchInput.value = state.query;
  categorySelect.value = state.category;
  storeSelect.value = state.store;
  discountSelect.value = String(state.discount);
  sortSelect.value = state.sort;
  document.querySelectorAll('[data-quick]').forEach((button) => {
    const active = button.dataset.quick === state.quick;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function matchesQuick(deal) {
  if (state.quick === 'low') return deal.verdict === 'New low';
  if (state.quick === 'forty') return discountOf(deal) >= 40;
  if (state.quick === 'under') return deal.price < 100;
  return true;
}

function filteredDeals() {
  const terms = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = deals.filter((deal) => {
    const haystack = `${deal.title} ${deal.store} ${deal.category} ${deal.verdict}`.toLowerCase();
    return terms.every((term) => haystack.includes(term))
      && (state.category === 'all' || deal.category === state.category)
      && (state.store === 'all' || deal.store === state.store)
      && discountOf(deal) >= state.discount
      && matchesQuick(deal);
  });
  return matches.sort((a, b) => {
    if (state.sort === 'discount') return discountOf(b) - discountOf(a) || b.score - a.score;
    if (state.sort === 'price-asc') return a.price - b.price || b.score - a.score;
    if (state.sort === 'price-desc') return b.price - a.price || b.score - a.score;
    return b.score - a.score || discountOf(b) - discountOf(a);
  });
}

function cardHtml(deal) {
  const [verdictBg, verdictInk] = verdictStyle(deal.verdict);
  const sourceLabel = deal.extraSource ? 'CNN + ZDNET' : deal.source;
  return `<article class="deal-card${deal.verdict === 'New low' ? ' is-low' : ''}" data-deal-id="${deal.id}">
    <div class="card-top">
      <span class="store-label"><span class="store-dot" style="--store-color:${storeColors[deal.store] ?? '#3155ff'}"></span>${escapeHtml(deal.store)}</span>
      <span class="discount-badge">−${discountOf(deal)}%</span>
    </div>
    <div class="product-row">
      <span class="product-icon" style="--icon-bg:${deal.category === 'Audio' ? '#e5e9ff' : deal.category === 'Gaming' ? '#f3e5ff' : deal.category === 'Kitchen' ? '#f9e8d7' : '#e8ebda'}">${icon(deal.icon)}</span>
      <div><h3 class="product-title">${escapeHtml(deal.title)}</h3><span class="category-name">${escapeHtml(deal.category)}</span></div>
    </div>
    <div class="price-row"><span class="price">${money(deal.price)}</span><span class="was">was ${money(deal.was)}</span><span class="saving">save ${money(savingOf(deal))}</span></div>
    <div class="verdict" style="--verdict-bg:${verdictBg};--verdict-ink:${verdictInk}"><span class="verdict-badge">${escapeHtml(deal.verdict)}</span><span class="verdict-text">${escapeHtml(deal.evidence)}</span></div>
    <div class="card-actions"><button class="details-button" type="button" data-details="${deal.id}">Evidence & compare</button><a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">View at ${escapeHtml(deal.store)} <span aria-hidden="true">↗</span></a></div>
    <div class="card-source"><a href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sourceLabel)}</a><time datetime="${deal.checked}">${checkedLabel(deal)}</time></div>
  </article>`;
}

function renderActiveFilters() {
  const tags = [];
  if (state.query) tags.push(['query', `Search: ${state.query}`]);
  if (state.category !== 'all') tags.push(['category', state.category]);
  if (state.store !== 'all') tags.push(['store', state.store]);
  if (state.discount) tags.push(['discount', `${state.discount}%+ off`]);
  if (state.quick !== 'all') tags.push(['quick', ({ low: 'New lows', forty: '40%+ off', under: 'Under $100' })[state.quick]]);
  activeFilters.innerHTML = tags.map(([kind, label]) => `<span class="filter-tag">${escapeHtml(label)}<button type="button" data-remove="${kind}" aria-label="Remove ${escapeHtml(label)} filter">×</button></span>`).join('');
}

function updateUrl() {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.category !== 'all') params.set('category', state.category);
  if (state.store !== 'all') params.set('store', state.store);
  if (state.discount) params.set('min', String(state.discount));
  if (state.quick !== 'all') params.set('quick', state.quick);
  if (state.sort !== 'best') params.set('sort', state.sort);
  const query = params.toString();
  history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
}

function render() {
  const visible = filteredDeals();
  grid.innerHTML = visible.map(cardHtml).join('');
  emptyState.hidden = visible.length !== 0;
  grid.hidden = visible.length === 0;
  resultCount.textContent = `${visible.length} ${visible.length === 1 ? 'offer' : 'offers'} · ${new Set(visible.map((deal) => deal.family)).size} ${new Set(visible.map((deal) => deal.family)).size === 1 ? 'product' : 'products'}`;
  renderActiveFilters();
  updateUrl();
}

function comparisonHtml(deal) {
  const alternatives = deals.filter((item) => item.family === deal.family).sort((a, b) => a.price - b.price);
  const lowest = Math.min(...alternatives.map((item) => item.price));
  if (alternatives.length < 2) return '<p class="condition">No second store for this product is included in the snapshot.</p>';
  return `<div class="compare-list">${alternatives.map((item) => `<a class="compare-row${item.price === lowest ? ' best' : ''}" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
    <span class="compare-store">${escapeHtml(item.store)} ${item.price === lowest ? '<span class="best-tag">· LOWEST</span>' : ''}</span><span class="compare-price">${money(item.price)}</span>
    <span class="compare-note">was ${money(item.was)} · ${discountOf(item)}% off · ${escapeHtml(item.verdict)}</span>
  </a>`).join('')}</div>`;
}

function openDeal(id) {
  const deal = deals.find((item) => item.id === id);
  if (!deal) return;
  const [verdictBg, verdictInk] = verdictStyle(deal.verdict);
  dialogContent.innerHTML = `<div class="dialog-head">
    <button class="dialog-close" type="button" data-close-dialog aria-label="Close deal details">×</button>
    <div class="dialog-product"><span class="product-icon">${icon(deal.icon)}</span><div><h2 id="dialog-title">${escapeHtml(deal.title)}</h2><p>${escapeHtml(deal.store)} · ${escapeHtml(deal.category)}</p></div></div>
    <div class="dialog-price"><span class="price">${money(deal.price)}</span><span class="was">usual ${money(deal.was)}</span><span class="discount-badge">−${discountOf(deal)}% · save ${money(savingOf(deal))}</span></div>
  </div>
  <div class="dialog-body">
    <section><h3>Why this grade</h3><div class="evidence-box" style="--verdict-bg:${verdictBg};--verdict-ink:${verdictInk}"><div class="verdict"><span class="verdict-badge">${escapeHtml(deal.verdict)}</span></div><p>${escapeHtml(deal.evidence)}</p><div class="price-math"><span>${money(deal.was)} usual</span><span>− ${money(savingOf(deal))}</span><strong>= ${money(deal.price)}</strong></div></div>
      <p class="condition"><strong>Condition:</strong> ${escapeHtml(deal.condition)}</p>
      <div class="dialog-actions"><a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Open ${escapeHtml(deal.store)} ↗</a><a class="source-link" href="${escapeHtml(deal.sourceUrl)}" target="_blank" rel="noopener noreferrer">Read price source ↗</a></div>
      <div class="dialog-source"><p><strong>Price read:</strong> ${escapeHtml(deal.source)}${deal.extraSource ? ` and ${escapeHtml(deal.extraSource.name)}` : ''}, ${checkedLabel(deal)} on 28 Nov 2026. The source names ${escapeHtml(deal.store)} and links this product.</p>${deal.extraSource ? `<a href="${escapeHtml(deal.extraSource.url)}" target="_blank" rel="noopener noreferrer">Corroboration: ${escapeHtml(deal.extraSource.name)} ↗</a>` : ''}</div>
    </section>
    <section><h3>Same product, other stores</h3>${comparisonHtml(deal)}<p class="condition">Comparison uses only offers in this static snapshot. “Lowest” means lowest checked price here, not a guarantee of the market’s lowest.</p></section>
  </div>`;
  dialog.showModal();
  document.body.style.overflow = 'hidden';
}

function resetFilters() {
  Object.assign(state, { query: '', category: 'all', store: 'all', discount: 0, quick: 'all', sort: 'best' });
  syncControls();
  render();
}

fillSelect(categorySelect, categories, 'All categories');
fillSelect(storeSelect, stores, 'All stores');
readUrlState();
syncControls();

document.querySelector('#offer-count').textContent = deals.length;
document.querySelector('#store-count').textContent = stores.length;
document.querySelector('#low-count').textContent = newLows;
document.querySelector('#checked-time').textContent = '28 NOV · 13:12 UTC';

searchInput.addEventListener('input', () => { state.query = searchInput.value; state.quick = 'all'; syncControls(); render(); });
categorySelect.addEventListener('change', () => { state.category = categorySelect.value; state.quick = 'all'; render(); });
storeSelect.addEventListener('change', () => { state.store = storeSelect.value; state.quick = 'all'; render(); });
discountSelect.addEventListener('change', () => { state.discount = Number(discountSelect.value); state.quick = 'all'; render(); });
sortSelect.addEventListener('change', () => { state.sort = sortSelect.value; render(); });
document.querySelectorAll('[data-quick]').forEach((button) => button.addEventListener('click', () => {
  state.quick = button.dataset.quick;
  if (state.quick === 'forty') state.discount = 40;
  if (state.quick === 'under') state.discount = 0;
  syncControls();
  render();
}));
activeFilters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-remove]');
  if (!button) return;
  const kind = button.dataset.remove;
  if (kind === 'query') state.query = '';
  if (kind === 'category') state.category = 'all';
  if (kind === 'store') state.store = 'all';
  if (kind === 'discount') state.discount = 0;
  if (kind === 'quick') state.quick = 'all';
  syncControls();
  render();
});
grid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-details]');
  if (button) openDeal(button.dataset.details);
});
document.querySelector('#best-deal-button').addEventListener('click', () => openDeal('airpods-pro-3-amazon'));
document.querySelector('#reset').addEventListener('click', resetFilters);
document.querySelector('#empty-reset').addEventListener('click', resetFilters);
dialog.addEventListener('click', (event) => {
  if (event.target === dialog || event.target.closest('[data-close-dialog]')) {
    dialog.close();
    document.body.style.overflow = '';
  }
});
dialog.addEventListener('close', () => { document.body.style.overflow = ''; });
document.addEventListener('keydown', (event) => {
  if (event.key === '/' && !dialog.open && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
});

render();
