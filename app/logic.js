import { quotes } from './quotes.js';

// Pure price maths, filtering and markup. No network, storage or global state.
export const discountOf = (deal) => Math.round((deal.was - deal.price) / deal.was * 100);
export const savingOf = (deal) => deal.was - deal.price;

export const quoteOf = (deal) => quotes[deal.id] ?? null;

export function verdictOf(deal) {
  if (deal.low) return 'Verified low';
  if (discountOf(deal) >= 30 || savingOf(deal) >= 100) return 'Strong price';
  return 'Routine cut';
}

export function scoreOf(deal) {
  return Math.min(99, Math.round(discountOf(deal) * 0.9 + (deal.low ? 30 : 0) + (savingOf(deal) >= 100 ? 8 : 0)));
}

export function money(value) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

export function checkedLabel(iso, compact = false) {
  const date = new Date(iso);
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const day = String(date.getUTCDate()).padStart(2, '0');
  const hour = String(date.getUTCHours()).padStart(2, '0');
  const minute = String(date.getUTCMinutes()).padStart(2, '0');
  return compact
    ? `${day} ${months[date.getUTCMonth()]} · ${hour}:${minute} UTC`
    : `${day} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}, ${hour}:${minute} UTC`;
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
      && (state.quick !== 'under' || deal.price < 100)
      && (state.quick !== 'saved' || state.saved.has(deal.id));
  });
  const by = {
    score: (a, b) => b.score - a.score || Number(b.low) - Number(a.low) || b.discount - a.discount,
    discount: (a, b) => b.discount - a.discount || b.score - a.score,
    'price-low': (a, b) => a.price - b.price || b.score - a.score,
    'price-high': (a, b) => b.price - a.price || b.score - a.score,
    saving: (a, b) => b.saving - a.saving || b.score - a.score,
  }[state.sort] ?? ((a, b) => b.score - a.score);
  return matching.sort(by);
}

const verdictClass = { 'Verified low': 'low', 'Strong price': 'strong', 'Routine cut': 'routine' };
const categoryIcon = {
  Audio: 'audio', Computing: 'computing', Wearables: 'wearables', Phones: 'phones',
  Accessories: 'accessories', 'Smart home': 'smart-home', Gaming: 'gaming', Toys: 'toys',
  Home: 'home', Apparel: 'apparel', Automotive: 'car-tech', 'Car tech': 'car-tech',
  'Home theater': 'home-theater', Cameras: 'cameras', Health: 'health', Office: 'office', Groceries: 'home', Furniture: 'office',
};
const categoryClass = (category) => category.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const publisherOf = (source) => source.name.startsWith('9to5') ? '9to5Toys' : source.name.startsWith('Best Buy') ? 'Best Buy' : source.name;

export function peersOf(deal, allDeals) {
  return allDeals.filter((item) => item.family === deal.family && item.store !== deal.store);
}

export function cardHtml(deal, checked, sources, allDeals, saved) {
  const source = sources[deal.source];
  const peers = peersOf(deal, allDeals);
  const icon = categoryIcon[deal.category] ?? 'accessories';
  const isSaved = saved.has(deal.id);
  return `<article class="deal-card" data-id="${escapeHtml(deal.id)}">
    <div class="card-head">
      <span class="store"><span class="glyph ${categoryClass(deal.category)}"><svg aria-hidden="true"><use href="#i-${icon}"></use></svg></span>${escapeHtml(deal.store)}</span>
      <span class="discount">−${deal.discount}%</span>
    </div>
    <h3 class="product">${escapeHtml(deal.product)}</h3>
    <div class="prices"><span class="now">${money(deal.price)}</span><span class="was">was ${money(deal.was)}</span><span class="save">save ${money(deal.saving)}</span></div>
    <div class="verdict ${verdictClass[deal.verdict]}"><b>${escapeHtml(deal.verdict)}</b><span>${escapeHtml(deal.signal)}</span></div>
    <div class="card-actions">
      <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Shop at ${escapeHtml(deal.store)} <span aria-hidden="true">↗</span></a>
      <div class="card-tools">${peers.length ? `<button type="button" class="text-button compare-button" data-compare="${escapeHtml(deal.id)}">Compare ${peers.length + 1} stores</button>` : ''}<button type="button" class="text-button" data-detail="${escapeHtml(deal.id)}">Evidence</button><button type="button" class="save-button" data-save="${escapeHtml(deal.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Unsave' : 'Save'} ${escapeHtml(deal.product)}">${isSaved ? '■' : '□'}</button></div>
    </div>
    <div class="card-meta"><a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">Source: ${escapeHtml(publisherOf(source))} ↗</a><time datetime="${escapeHtml(deal.checked)}">Checked ${checkedLabel(deal.checked, true)}</time><span class="score" title="Evidence score: discount, verified-low claim and dollars saved">${deal.score}<small>/99</small></span></div>
  </article>`;
}

export function detailHtml(deal, checked, sources, allDeals) {
  const source = sources[deal.source];
  const peers = peersOf(deal, allDeals);
  const family = [deal, ...peers].sort((a, b) => a.price - b.price);
  const compareRows = peers.length ? `<h3>Same product, other stores</h3><ul class="detail-list">${family.map((item) => `<li><span>${escapeHtml(item.store)}</span><b>${money(item.price)}</b><span>−${item.discount}%</span></li>`).join('')}</ul>` : '';
  const extraSource = deal.extra ? `<p>Second source: <a href="${escapeHtml(sources[deal.extra].url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sources[deal.extra].name)} ↗</a></p>` : '';
  const quote = quoteOf(deal);
  const quoteLine = quote ? `<blockquote class="detail-quote">“${escapeHtml(quote)}”<small>${escapeHtml(source.name)} · ${escapeHtml(source.date)}</small></blockquote>` : '';
  return `<div class="detail">
    <p class="detail-kicker">${escapeHtml(deal.store)} · ${escapeHtml(deal.category)}</p>
    <h2 id="detail-title">${escapeHtml(deal.product)}</h2>
    <div class="detail-prices"><strong>${money(deal.price)}</strong><del>was ${money(deal.was)}</del><span>−${deal.discount}% · save ${money(deal.saving)}</span></div>
    <p class="detail-verdict ${verdictClass[deal.verdict]}"><b>${escapeHtml(deal.verdict)}</b> — ${escapeHtml(deal.signal)}.</p>
    <p>The discount is calculated from the two printed prices: <code>(${money(deal.was)} − ${money(deal.price)}) ÷ ${money(deal.was)}</code>. Evidence score ${deal.score}/99.</p>
    ${quoteLine}
    <p>Price read <time datetime="${escapeHtml(deal.checked)}">${checkedLabel(deal.checked)}</time> from <a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name)} (${escapeHtml(source.date)}) ↗</a>. ${extraSource}</p>
    ${deal.code ? `<p class="detail-code">Checkout code: <b>${escapeHtml(deal.code)}</b></p>` : ''}
    ${compareRows}
    <p class="detail-note">The store link opens this product. Stock, shipping, tax and checkout conditions can change; confirm the final price before buying.</p>
    <div class="detail-actions"><a class="primary-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer">Open at ${escapeHtml(deal.store)} ↗</a><button type="button" id="detail-close">Close</button></div>
  </div>`;
}

export function comparisonHtml(comparison, byId, checked, sources) {
  const offers = comparison.offers.map((id) => byId.get(id)).filter(Boolean).sort((a, b) => a.price - b.price);
  const bestPrice = offers[0]?.price;
  const rows = offers.map((deal) => {
    const source = sources[deal.source];
    const best = deal.price === bestPrice;
    return `<tr class="${best ? 'best-price' : ''}"><td><span class="compare-store">${escapeHtml(deal.store)}</span>${best ? '<span class="best-label">LOWEST</span>' : ''}</td><td><strong>${money(deal.price)}</strong><del>was ${money(deal.was)}</del></td><td>−${deal.discount}%</td><td>${deal.code ? `<span class="code-label">${escapeHtml(deal.code)}</span>` : '<span class="condition-label">No code</span>'}</td><td><a href="${escapeHtml(deal.url)}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escapeHtml(deal.product)} at ${escapeHtml(deal.store)}">Open ↗</a></td></tr>`;
  }).join('');
  const sourceLinks = [...new Set(offers.map((deal) => deal.source))].map((key) => `<a href="${escapeHtml(sources[key].url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(publisherOf(sources[key]))} ↗</a>`).join('');
  return `<article class="comparison-card" data-comparison="${escapeHtml(comparison.id)}"><div class="comparison-head"><div><p class="comparison-kicker">EXACT MODEL MATCH</p><h3>${escapeHtml(comparison.product)}</h3></div><span class="comparison-note">${escapeHtml(comparison.note)}</span></div><div class="table-wrap"><table><thead><tr><th>Store</th><th>Price</th><th>Cut</th><th>Condition</th><th>Store link</th></tr></thead><tbody>${rows}</tbody></table></div><div class="comparison-meta"><span>Checked ${checkedLabel(checked, true)}</span><span>Sources: ${sourceLinks}</span></div></article>`;
}

export function sourceHtml(sources) {
  return Object.values(sources).map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer"><b>${escapeHtml(source.name)}</b><span>${escapeHtml(source.date)} ↗</span></a>`).join('');
}
