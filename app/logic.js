// Pure deal maths and markup. Nothing here reads the network or mutates state.
export const discountOf = (deal) => Math.round((deal.was - deal.price) / deal.was * 100);
export const savingOf = (deal) => deal.was - deal.price;

export function verdictOf(deal) {
  if (deal.low) return 'Verified low';
  if (discountOf(deal) >= 30 || savingOf(deal) >= 100) return 'Strong price';
  return 'Routine cut';
}

export function scoreOf(deal) {
  return Math.min(99, Math.round(discountOf(deal) * 1.5 + (deal.low ? 12 : 0)));
}

export function money(value) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

export function checkedLabel(iso) {
  const date = new Date(iso);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hour = String(date.getUTCHours()).padStart(2, '0');
  const minute = String(date.getUTCMinutes()).padStart(2, '0');
  return `${day} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}, ${hour}:${minute} UTC`;
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

export function enrich(list) {
  return list.map((deal) => ({ ...deal, discount: discountOf(deal), saving: savingOf(deal), verdict: verdictOf(deal), score: scoreOf(deal) }));
}

export function filterDeals(list, state) {
  const terms = state.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matching = list.filter((deal) => {
    const haystack = `${deal.product} ${deal.store} ${deal.category} ${deal.verdict} ${deal.signal}`.toLowerCase();
    return terms.every((term) => haystack.includes(term))
      && (state.category === 'all' || deal.category === state.category)
      && (state.store === 'all' || deal.store === state.store)
      && deal.discount >= state.minimum
      && (state.quick !== 'low' || deal.low)
      && (state.quick !== 'forty' || deal.discount >= 40)
      && (state.quick !== 'under' || deal.price < 100);
  });
  const by = {
    score: (a, b) => b.score - a.score || b.discount - a.discount,
    discount: (a, b) => b.discount - a.discount || b.score - a.score,
    'price-low': (a, b) => a.price - b.price || b.score - a.score,
    'price-high': (a, b) => b.price - a.price || b.score - a.score,
    saving: (a, b) => b.saving - a.saving || b.score - a.score,
  }[state.sort] ?? ((a, b) => b.score - a.score);
  return matching.sort(by);
}

const verdictClass = {
  'Verified low': 'low',
  'Strong price': 'strong',
  'Routine cut': 'routine',
};

export function cardHtml(deal, checked, sources) {
  const source = sources[deal.source];
  const sourceLabel = deal.extra ? `${source.name} + ${sources[deal.extra].name}` : source.name;
  return `<article class="deal-card" data-id="${escapeHtml(deal.id)}">
    <div class="card-head">
      <span class="store"><i aria-hidden="true"></i>${escapeHtml(deal.store)}</span>
      <span class="pct">−${deal.discount}%</span>
    </div>
    <h3 class="product">${escapeHtml(deal.product)}</h3>
    <div class="prices"><span class="now">${money(deal.price)}</span><span class="was">${money(deal.was)}</span><span class="save">save ${money(deal.saving)}</span></div>
    <div class="verdict ${verdictClass[deal.verdict]}"><b>${escapeHtml(deal.verdict)}</b><span>${escapeHtml(deal.signal)}</span></div>
    <div class="card-actions">
      <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">View at ${escapeHtml(deal.store)} <span aria-hidden="true">↗</span></a>
      <button type="button" class="detail-button" data-detail="${escapeHtml(deal.id)}">Why this grade</button>
    </div>
    <div class="card-meta">
      <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">Source: ${escapeHtml(sourceLabel)} ↗</a>
      <time datetime="${escapeHtml(deal.checked)}">Checked ${checkedLabel(deal.checked)}</time>
      <span class="score" title="1.5 × discount%, plus 12 when the source confirms a low">Score ${deal.score}</span>
    </div>
  </article>`;
}

export function detailHtml(deal, checked, sources, allDeals) {
  const source = sources[deal.source];
  const others = allDeals
    .filter((item) => item.store === deal.store && item.id !== deal.id)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  const rows = others.map((item) => `<li><span>${escapeHtml(item.product)}</span><b>${money(item.price)}</b><span>−${item.discount}%</span></li>`).join('');
  const extraSource = deal.extra ? `<p><a href="${escapeHtml(sources[deal.extra].url)}" target="_blank" rel="noopener noreferrer">Second source: ${escapeHtml(sources[deal.extra].name)} ↗</a></p>` : '';
  return `<div class="detail">
    <p class="detail-kicker">${escapeHtml(deal.store)} · ${escapeHtml(deal.category)}</p>
    <h2 id="detail-title">${escapeHtml(deal.product)}</h2>
    <div class="detail-prices"><strong>${money(deal.price)}</strong><del>${money(deal.was)}</del><span>−${deal.discount}% · save ${money(deal.saving)}</span></div>
    <p class="detail-verdict ${verdictClass[deal.verdict]}"><b>${escapeHtml(deal.verdict)}</b> — ${escapeHtml(deal.signal)}. Deal score ${deal.score}.</p>
    <p>Price read <time datetime="${escapeHtml(deal.checked)}">${checkedLabel(deal.checked)}</time> from <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name)} (${escapeHtml(source.date)}) ↗</a>. ${extraSource}</p>
    ${deal.code ? `<p class="detail-code">Checkout code: <b>${escapeHtml(deal.code)}</b></p>` : ''}
    <p class="detail-note">Store conditions and stock can change. The store link opens the exact product page named by the roundup.</p>
    <h3>Other high-scoring offers at ${escapeHtml(deal.store)}</h3>
    <ul class="detail-list">${rows || '<li>No other offer from this store is in the snapshot.</li>'}</ul>
    <div class="detail-actions"><a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Open the product at ${escapeHtml(deal.store)} ↗</a><button type="button" id="detail-close">Close</button></div>
  </div>`;
}

export function sourceHtml(sources) {
  return Object.values(sources).map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer"><b>${escapeHtml(source.name)}</b><span>${escapeHtml(source.date)} ↗</span></a>`).join('');
}
