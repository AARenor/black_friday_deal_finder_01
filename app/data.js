// Priceproof's snapshot. Every row below was read from one of the five named
// deal roundups on 28 November 2026; `was` is the regular price that source
// printed beside the sale price. The site computes all percentages itself.
export const checkedAt = '2026-11-28T16:18:00Z';

export const sources = {
  hub: {
    name: '9to5Toys Black Friday hub',
    url: 'https://9to5toys.com/2026/11/27/black-friday-hub-all-best-deals-live/',
    date: '27 Nov 2026',
  },
  mac: {
    name: '9to5Mac Cyber Monday weekend',
    url: 'https://9to5mac.com/2026/11/28/best-apple-black-friday-deals-airpods-pro-3-macbook/',
    date: '28 Nov 2026',
  },
  bestbuy: {
    name: '9to5Toys Best Buy cart',
    url: 'https://9to5toys.com/2026/11/27/gear-we-buying-best-buy-black-friday-sale/',
    date: '27 Nov 2026',
  },
  lego: {
    name: '9to5Toys LEGO roundup',
    url: 'https://9to5toys.com/2026/11/27/amazon-lego-black-friday-sale-statue-of-liberty-more/',
    date: '27 Nov 2026',
  },
  weekly: {
    name: '9to5Toys Cyber Monday weekly',
    url: 'https://9to5toys.com/2026/11/28/this-weeks-best-deals-cyber-monday-edition/',
    date: '28 Nov 2026',
  },
};

// `low` is true only when the cited source explicitly calls out an all-time,
// first-ever or yearly low. Everything else is graded from the numbers alone.
export const deals = [
  {
    id: 'airpods3', product: 'AirPods Pro 3', family: 'airpods-pro-3',
    store: 'Amazon', category: 'Audio', price: 149, was: 249,
    url: 'https://www.amazon.com/dp/B0FQFB8FMG', source: 'hub', extra: 'mac',
    signal: '$100 off in both roundups', low: false,
  },
  {
    id: 'airpodsmax', product: 'AirPods Max 2', family: 'airpods-max-2',
    store: 'Amazon', category: 'Audio', price: 419, was: 549,
    url: 'https://www.amazon.com/dp/B0GSS4SGZR', source: 'hub',
    signal: '$130 off', low: false,
  },
  {
    id: 'airtag2', product: 'AirTag 2, single', family: 'airtag-2',
    store: 'Amazon', category: 'Accessories', price: 18, was: 29,
    url: 'https://www.amazon.com/dp/B0GJTFXNRX', source: 'hub',
    signal: 'All-time low', low: true,
  },
  {
    id: 'pencilc', product: 'Apple Pencil (USB-C)', family: 'apple-pencil',
    store: 'Amazon', category: 'Accessories', price: 49, was: 79,
    url: 'https://www.amazon.com/dp/B0CL7J12YK', source: 'weekly',
    signal: 'Black Friday low at $49', low: true,
  },
  {
    id: 'watch12', product: 'Apple Watch Series 12, 42mm', family: 'watch-series-12',
    store: 'Amazon', category: 'Wearables', price: 299, was: 399,
    url: 'https://www.amazon.com/dp/B0HJB63G4M', source: 'hub',
    signal: 'All-time low', low: true,
  },
  {
    id: 'watchse3', product: 'Apple Watch SE 3, 40mm', family: 'watch-se-3',
    store: 'Amazon', category: 'Wearables', price: 179, was: 249,
    url: 'https://www.amazon.com/dp/B0J8ZQO38', source: 'weekly',
    signal: 'Black Friday all-time low from $179', low: true,
  },
  {
    id: 'ultra4', product: 'Apple Watch Ultra 4, Ocean', family: 'watch-ultra-4',
    store: 'Amazon', category: 'Wearables', price: 649, was: 799,
    url: 'https://www.amazon.com/dp/B0HJB42BMK', source: 'hub',
    signal: 'New all-time low, $150 off', low: true,
  },
  {
    id: 'neo256', product: 'MacBook Neo, 256GB', family: 'macbook-neo',
    store: 'Amazon', category: 'Computing', price: 599, was: 699,
    url: 'https://www.amazon.com/dp/B0GR6F79MT', source: 'hub',
    signal: 'Now even lower, $100 off', low: false,
  },
  {
    id: 'air1tb', product: 'M5 MacBook Air 13-inch, 1TB', family: 'm5-air',
    store: 'Amazon', category: 'Computing', price: 1199, was: 1599,
    url: 'https://www.amazon.com/dp/B0GR1FSY63', source: 'hub',
    signal: '$400 off', low: false,
  },
  {
    id: 'm6pro', product: 'M6 MacBook Pro 14-inch, 1TB', family: 'm6-pro',
    store: 'Amazon', category: 'Computing', price: 1749, was: 1999,
    url: 'https://www.amazon.com/dp/B0HPGSTXXX', source: 'hub',
    signal: 'All-time low, $250 off', low: true,
  },
  {
    id: 'beats360', product: 'Beats 360 over-ear headphones', family: 'beats-360',
    store: 'Amazon', category: 'Audio', price: 249, was: 349,
    url: 'https://www.amazon.com/dp/B0HBZPBVQJ', source: 'hub',
    signal: 'All-time low', low: true,
  },
  {
    id: 'ipadmini', product: 'OLED iPad mini (A20 Pro)', family: 'ipad-mini',
    store: 'Amazon', category: 'Computing', price: 599, was: 699,
    url: 'https://www.amazon.com/dp/B0HPC1JLCQ', source: 'hub',
    signal: 'All-time low, $100 off', low: true,
  },
  {
    id: 'ipad11', product: 'iPad 11-inch, 128GB', family: 'ipad-11',
    store: 'Amazon', category: 'Computing', price: 379, was: 449,
    url: 'https://www.amazon.com/dp/B0GQD01ZY', source: 'weekly',
    signal: 'Current-gen iPad down at $379', low: false,
  },
  {
    id: 'pixelwatch', product: 'Pixel Watch 5, 41mm', family: 'pixel-watch-5',
    store: 'Amazon', category: 'Wearables', price: 285, was: 400,
    url: 'https://www.amazon.com/dp/B0H7X25DRT', source: 'hub',
    signal: '$115 off, below official Black Friday price', low: false,
  },
  {
    id: 'pixel11', product: 'Google Pixel 11', family: 'pixel-11',
    store: 'Amazon', category: 'Phones', price: 692, was: 899,
    url: 'https://www.amazon.com/dp/B0H836MLYT', source: 'hub',
    signal: '$207 off, now even lower', low: false,
  },
  {
    id: 'pixelbuds', product: 'Pixel Buds Pro 3', family: 'pixel-buds',
    store: 'Amazon', category: 'Audio', price: 167, was: 229,
    url: 'https://www.amazon.com/dp/B0D79ND3N7', source: 'hub',
    signal: 'Nearly 30% off', low: false,
  },
  {
    id: 'googlehome', product: 'Google Home Speaker, Jade', family: 'google-home',
    store: 'Best Buy', category: 'Smart home', price: 80, was: 100,
    url: 'https://www.bestbuy.com/product/google-home-speaker-smart-speaker-with-gemini-for-home-voice-assistant-and-360-degree-sound-jade/J39TC8JG7R',
    source: 'hub', signal: 'All-time low', low: true,
  },
  {
    id: 'nestthermo', product: 'Nest Learning Thermostat, 4th gen', family: 'nest-thermo',
    store: 'Best Buy', category: 'Smart home', price: 220, was: 280,
    url: 'https://www.bestbuy.com/product/google-nest-learning-thermostat-4th-gen-with-nest-temperature-sensor-2nd-gen-polished-obsidian/JJ8T5CCSRJ',
    source: 'hub', signal: '$60 off', low: false,
  },
  {
    id: 'zfold8', product: 'Galaxy Z Fold 8, 256GB', family: 'z-fold-8',
    store: 'Amazon', category: 'Phones', price: 1500, was: 1900,
    url: 'https://www.amazon.com/dp/B0H12M2TY4', source: 'hub',
    signal: 'Amazon all-time low, $400 off', low: true,
  },
  {
    id: 's26ultra', product: 'Galaxy S26 Ultra, 256GB', family: 's26-ultra',
    store: 'Amazon', category: 'Phones', price: 950, was: 1400,
    url: 'https://www.amazon.com/dp/B0G4SWDH8P', source: 'hub',
    signal: '$450 off', low: false,
  },
  {
    id: 'buds4pro', product: 'Galaxy Buds 4 Pro', family: 'buds-4-pro',
    store: 'Amazon', category: 'Audio', price: 170, was: 250,
    url: 'https://www.amazon.com/dp/B0G1PJLWLZ', source: 'hub',
    signal: 'Amazon all-time low, $80 off', low: true,
  },
  {
    id: 'tabs10', product: 'Galaxy Tab S10 Lite, 128GB', family: 'tab-s10-lite',
    store: 'Amazon', category: 'Computing', price: 300, was: 400,
    url: 'https://www.amazon.com/dp/B0FF5JJ3CP', source: 'hub',
    signal: '$100 off', low: false,
  },
  {
    id: 'iphoneair', product: 'iPhone Air, 256GB', family: 'iphone-air',
    store: 'Best Buy', category: 'Phones', price: 800, was: 1099,
    url: 'https://www.bestbuy.com/product/apple-iphone-air-256gb-unlocked-space-black/JJGCQLRKC2',
    source: 'hub', signal: '$299 off unlocked', low: false,
  },
  {
    id: 'donkeykong', product: 'Donkey Kong Bananza', family: 'donkey-kong',
    store: 'Amazon', category: 'Gaming', price: 49, was: 70,
    url: 'https://www.amazon.com/dp/B0F66KLYVH', source: 'hub',
    signal: '$49 (regular $70)', low: false,
  },
  {
    id: 'marioparty', product: 'Super Mario Party Jamboree', family: 'mario-party',
    store: 'Amazon', category: 'Gaming', price: 40, was: 60,
    url: 'https://www.amazon.com/dp/B0D8SHLWZR', source: 'hub',
    signal: '$20 off', low: false,
  },
  {
    id: 'legoliberty', product: 'LEGO Architecture Statue of Liberty', family: 'lego-liberty',
    store: 'Amazon', category: 'Toys', price: 84, was: 120,
    url: 'https://www.amazon.com/dp/B0793JTRKG', source: 'lego',
    signal: 'Lowest price seen this year; retired set', low: true,
  },
  {
    id: 'legorhino', product: 'LEGO Creator Majestic Rhino', family: 'lego-rhino',
    store: 'Amazon', category: 'Toys', price: 30, was: 60,
    url: 'https://www.amazon.com/dp/B0DRW69H11', source: 'lego',
    signal: '50% off', low: false,
  },
  {
    id: 'legodroid', product: 'LEGO Star Wars Battle Droid with STAP', family: 'lego-droid',
    store: 'Amazon', category: 'Toys', price: 84, was: 140,
    url: 'https://www.amazon.com/dp/B0DRW6VY43', source: 'lego',
    signal: '40% off', low: false,
  },
  {
    id: 'legopeugeot', product: 'LEGO Technic PEUGEOT 9X8 Hypercar', family: 'lego-peugeot',
    store: 'Amazon', category: 'Toys', price: 140, was: 200,
    url: 'https://www.amazon.com/dp/B0BNW95ZT1', source: 'lego',
    signal: '30% off', low: false,
  },
  {
    id: 'blinkmini', product: 'Blink Mini 2K+ camera, 2-pack', family: 'blink-mini',
    store: 'Best Buy', category: 'Smart home', price: 20, was: 70,
    url: 'https://www.bestbuy.com/product/blink-mini-2k-compact-plug-in-security-camera-2k-video-resolution-color-night-vision-enhanced-audio-2-cam-white/J39TLS9ST5',
    source: 'bestbuy', signal: '$50 off; $10 per camera', low: false,
  },
  {
    id: 'ringdoorbell', product: 'Ring Battery Doorbell 2K', family: 'ring-doorbell',
    store: 'Best Buy', category: 'Smart home', price: 40, was: 100,
    url: 'https://www.bestbuy.com/product/ring-battery-doorbell-2k-2026-retinal-2k-wide-angle-video-6x-enhanced-zoom-two-way-talk-and-built-in-battery-speckled-grey/J39TLSSR6C',
    source: 'bestbuy', signal: '$60 off', low: false,
  },
  {
    id: 'shokz', product: 'Shokz OpenDots 2, Navy', family: 'shokz-opendots',
    store: 'Best Buy', category: 'Audio', price: 140, was: 200,
    url: 'https://www.bestbuy.com/product/shokz-opendots-2-open-ear-clip-on-true-wireless-bluetooth-earbuds-navy-blue/J3GWHQKLHR',
    source: 'bestbuy', signal: 'Best price of 2026', low: true,
  },
  {
    id: 'sennheiser', product: 'Sennheiser MOMENTUM 4', family: 'momentum-4',
    store: 'Best Buy', category: 'Audio', price: 180, was: 300,
    url: 'https://www.bestbuy.com/product/sennheiser-momentum-4-wireless-adaptive-noise-canceling-over-the-ear-headphones-denim/J3GW2LH65F/sku/6557562',
    source: 'bestbuy', signal: '40% off', low: false,
  },
  {
    id: 'boseultra', product: 'Bose Lifestyle Ultra, Driftwood', family: 'bose-ultra',
    store: 'Best Buy', category: 'Audio', price: 329, was: 379,
    url: 'https://www.bestbuy.com/product/bose-lifestyle-ultra-home-speaker-with-truespatial-audio-airplay-google-cast-bluetooth-driftwood-sand/J7C5V6WJQQ',
    source: 'bestbuy', signal: 'Rare Driftwood deal, $50 off', low: false,
  },
  {
    id: 'hpenvy', product: 'HP Envy Photo 7975 printer', family: 'envy-7975',
    store: 'Best Buy', category: 'Computing', price: 160, was: 240,
    url: 'https://www.bestbuy.com/product/hp-envy-photo-7975-wireless-ai-enabled-all-in-one-inkjet-printer-w-3-months-of-instant-ink-white/JJGQJQCFQK/sku/6638827',
    source: 'bestbuy', signal: '$80 off', low: false,
  },
  {
    id: 'yalelock', product: 'Yale Assure Lock 2 with Wi-Fi', family: 'yale-lock',
    store: 'Best Buy', category: 'Smart home', price: 175, was: 300,
    url: 'https://www.bestbuy.com/product/yale-assure-lock-2-smart-lock-wi-fi-deadbolt-with-touchscreen-keypad--fingerprint-access-black-suede/J7684KXPLY/sku/6554595',
    source: 'bestbuy', signal: '$125 off', low: false,
  },
  {
    id: 'fusiondock', product: 'iVANKY FusionDock Ultra, 26-in-1', family: 'fusiondock',
    store: 'iVANKY', category: 'Accessories', price: 599.99, was: 749.99,
    url: 'https://ivanky.com/products/fusiondock-ultra', source: 'hub',
    signal: 'Very best price of the year; $50 under next best',
    low: true, code: '9TO5MAC',
  },
  {
    id: 'qrevo', product: 'Roborock Qrevo S Pro robot vacuum', family: 'qrevo-s-pro',
    store: 'Amazon', category: 'Home', price: 380, was: 700,
    url: 'https://www.amazon.com/dp/B0GGRSMXKN', source: 'hub',
    signal: '$320 off', low: false,
  },
];
