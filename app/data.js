// Priceproof's snapshot. Every row below was read from one of the nine named
// roundups or product pages on 28 November 2026; `was` is the regular price
// that source printed beside the sale price. The site computes all percentages.
export const checkedAt = '2026-11-28T19:12:00Z';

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
  apple28: {
    name: '9to5Toys Apple deals',
    url: 'https://9to5toys.com/2026/11/28/best-apple-black-friday-deals-airpods-pro-macbook-ipad-airtags-2/',
    date: '28 Nov 2026',
  },
  bestbuyhub: {
    name: 'Best Buy main-event roundup',
    url: 'https://9to5toys.com/2026/11/27/best-buy-main-event-black-friday-sale-now-live/',
    date: '27 Nov 2026',
  },
  bbairpods: {
    name: 'Best Buy AirPods Pro 3 page',
    url: 'https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F/sku/6376563',
    date: '28 Nov 2026',
  },
  bbdock: {
    name: 'Best Buy FusionDock Ultra page',
    url: 'https://www.bestbuy.com/product/ivanky-fusiondock-ultra-thunderbolt-5-tb5-docking-station-26-in-1-quad-6k-display-10gbe-140w-charging-for-macbook-black/CZTZ2F2X3X',
    date: '28 Nov 2026',
  },
};

// `low` is true only when the cited source explicitly calls out an all-time,
// first-ever or yearly low. Everything else is graded from the numbers alone.
export const deals = [
  {
    id: 'airpods3', product: 'AirPods Pro 3', family: 'airpods-pro-3',
    store: 'Amazon', category: 'Audio', price: 149, was: 249,
    url: 'https://www.amazon.com/dp/B0FQFB8FMG', source: 'weekly', extra: 'hub',
    signal: 'All-time low; $100 off', low: true,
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
    url: 'https://www.amazon.com/dp/B0HJB1CGR3', source: 'weekly',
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
    url: 'https://www.amazon.com/dp/B0DZ75TN5F', source: 'apple28',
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
    id: 'pixelbuds', product: 'Google Pixel Buds Pro 2', family: 'pixel-buds-pro-2',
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
    url: 'https://www.amazon.com/dp/B0F66KLYVH', source: 'weekly', extra: 'hub',
    signal: 'All-time low; $30 off', low: true,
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
  {
    id: 'a17', product: 'Galaxy A17 5G, 128GB Gray', family: 'galaxy-a17',
    store: 'Amazon', category: 'Phones', price: 230, was: 270,
    url: 'https://www.amazon.com/dp/B0G1V36T98', source: 'hub',
    signal: '$40 off', low: false,
  },
  {
    id: 's26fe128', product: 'Galaxy S26 FE, 128GB Pistachio', family: 's26-fe',
    store: 'Amazon', category: 'Phones', price: 500, was: 700,
    url: 'https://www.amazon.com/dp/B0H7T29QDR', source: 'hub',
    signal: '$200 off', low: false,
  },
  {
    id: 'tabs11', product: 'Galaxy Tab S11, 128GB', family: 'tab-s11',
    store: 'Amazon', category: 'Computing', price: 700, was: 1000,
    url: 'https://www.amazon.com/dp/B0FGKCL9C2', source: 'hub',
    signal: '$300 off', low: false,
  },
  {
    id: 'legouisabelle', product: "LEGO Animal Crossing Isabelle's House", family: 'lego-isabelle',
    store: 'Amazon', category: 'Toys', price: 28, was: 40,
    url: 'https://www.amazon.com/dp/B0CGYFZLFC', source: 'lego',
    signal: '$28 (regular $40)', low: false,
  },
  {
    id: 'legoblathers', product: "LEGO Animal Crossing Blathers's Museum", family: 'lego-blathers',
    store: 'Amazon', category: 'Toys', price: 48, was: 72,
    url: 'https://www.amazon.com/dp/B0DRW8G3VY', source: 'lego',
    signal: '$48 (regular $72)', low: false,
  },
  {
    id: 'legonook', product: "LEGO Animal Crossing Nook's Cranny & Rosie's", family: 'lego-nook',
    store: 'Amazon', category: 'Toys', price: 52, was: 75,
    url: 'https://www.amazon.com/dp/B0CGY1LZ78', source: 'lego',
    signal: '$52 (regular $75)', low: false,
  },
  {
    id: 'legobonsai', product: 'LEGO Botanicals Mini Bonsai Trees', family: 'lego-bonsai',
    store: 'Amazon', category: 'Toys', price: 45, was: 65,
    url: 'https://www.amazon.com/dp/B0DRW8G3WK', source: 'lego',
    signal: '$45 (regular $65)', low: false,
  },
  {
    id: 'legoambulance', product: 'LEGO City Emergency Air Ambulance', family: 'lego-ambulance',
    store: 'Amazon', category: 'Toys', price: 38, was: 52,
    url: 'https://www.amazon.com/dp/B0DRW6K64Q', source: 'lego',
    signal: '$38 (regular $52)', low: false,
  },
  {
    id: 'legocruella', product: 'LEGO Disney Cruella De Vil’s Car', family: 'lego-cruella',
    store: 'Amazon', category: 'Toys', price: 35, was: 50,
    url: 'https://www.amazon.com/dp/B0DRW7WXDF', source: 'lego',
    signal: '$35 (regular $50)', low: false,
  },
  {
    id: 'legothestral', product: 'LEGO Harry Potter Thestral Family', family: 'lego-thestral',
    store: 'Amazon', category: 'Toys', price: 42, was: 70,
    url: 'https://www.amazon.com/dp/B0DRW5SRH5', source: 'lego',
    signal: '$42 (regular $70)', low: false,
  },
  {
    id: 'legobumblebee', product: 'LEGO Icons Transformers Bumblebee', family: 'lego-bumblebee',
    store: 'Amazon', category: 'Toys', price: 63, was: 90,
    url: 'https://www.amazon.com/dp/B0CV2KBSKP', source: 'lego',
    signal: 'Year low on a retired set', low: true,
  },
  {
    id: 'legoflowers', product: 'LEGO Icons Dried Flower Centerpiece', family: 'lego-flowers',
    store: 'Amazon', category: 'Toys', price: 35, was: 50,
    url: 'https://www.amazon.com/dp/B0BGQLZ921', source: 'lego',
    signal: '$35 (regular $50)', low: false,
  },
  {
    id: 'legotri', product: 'LEGO Jurassic World Triceratops Skull', family: 'lego-triceratops',
    store: 'Amazon', category: 'Toys', price: 31, was: 45,
    url: 'https://www.amazon.com/dp/B0DJ1C9T61', source: 'lego',
    signal: '$31 (regular $45)', low: false,
  },
  {
    id: 'legof1', product: 'LEGO F1 Collectible Race Cars, 6-pack', family: 'lego-f1',
    store: 'Amazon', category: 'Toys', price: 19, was: 30,
    url: 'https://www.amazon.com/dp/B0DJ1CGPKN', source: 'lego',
    signal: '$19 (regular $30)', low: false,
  },
  {
    id: 'legoluigi', product: 'LEGO Super Mario Adventures with Luigi', family: 'lego-luigi',
    store: 'Amazon', category: 'Toys', price: 35, was: 47,
    url: 'https://www.amazon.com/dp/B0CV27VY6L', source: 'lego',
    signal: '$35 (regular $47)', low: false,
  },
  {
    id: 'metroid', product: 'Metroid Prime 4: Beyond — Switch 2 Edition', family: 'metroid-prime-4',
    store: 'Amazon', category: 'Gaming', price: 49, was: 70,
    url: 'https://www.amazon.com/dp/B0FQXR2NPH', source: 'apple28',
    signal: '$49 (regular $70)', low: false,
  },
  {
    id: 'galaxys', product: 'Super Mario Galaxy + Galaxy 2', family: 'super-mario-galaxy',
    store: 'Amazon', category: 'Gaming', price: 49, was: 70,
    url: 'https://www.amazon.com/dp/B0FNQKK1C1', source: 'hub',
    signal: '$49 (regular $70)', low: false,
  },
  {
    id: 'maggo2pro', product: 'Anker MagGo 2 Pro 10K Qi2 power bank', family: 'maggo-2-pro',
    store: 'Amazon', category: 'Accessories', price: 86, was: 110,
    url: 'https://www.amazon.com/dp/B0GVYMQ3GT', source: 'hub',
    signal: '$86 (regular $110)', low: false,
  },
  // The roundup's redirect now reaches Amazon's B0GS5HVBGG listing directly.
  {
    id: 'anker150w', product: 'Anker 150W Slim USB-C travel charging station', family: 'anker-150w',
    store: 'Amazon', category: 'Accessories', price: 60, was: 80,
    url: 'https://www.amazon.com/dp/B0GS5HVBGG', source: 'apple28',
    signal: 'All-time low', low: true,
  },
  // Cross-store offers: the second source on each row is the retailer's own
  // product page. The comparisons export below pairs these with the Amazon
  // listings in the same family.
  {
    id: 'airpods3bb', product: 'AirPods Pro 3', family: 'airpods-pro-3',
    store: 'Best Buy', category: 'Audio', price: 149.99, was: 249,
    url: 'https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F/sku/6376563',
    source: 'bestbuyhub', extra: 'bbairpods', signal: '$0.99 above Amazon', low: false,
  },
  {
    id: 'fusiondockbb', product: 'iVANKY FusionDock Ultra, 26-in-1', family: 'fusiondock',
    store: 'Best Buy', category: 'Accessories', price: 599.99, was: 749.99,
    url: 'https://www.bestbuy.com/product/ivanky-fusiondock-ultra-thunderbolt-5-tb5-docking-station-26-in-1-quad-6k-display-10gbe-140w-charging-for-macbook-black/CZTZ2F2X3X',
    source: 'bbdock', signal: '$150 off; no code needed', low: false,
  },
  // More weekly-source offers. Each `was` is printed as "Reg." in that
  // roundup; no regular price is inferred from a percentage alone.
  {
    id: 'gradualsherpa', product: 'G Gradual Sherpa-Lined Sweatshirt', family: 'g-gradual-sherpa',
    store: 'Amazon', category: 'Apparel', price: 28.5, was: 40,
    url: 'https://www.amazon.com/dp/B0D9NT319S', source: 'weekly',
    signal: '$11.50 off', low: false,
  },
  {
    id: 'brunomarc', product: 'Bruno Marc Mesh Dress Shoes', family: 'bruno-marc-mesh',
    store: 'Amazon', category: 'Apparel', price: 27.5, was: 47,
    url: 'https://www.amazon.com/dp/B0GCLBCBTH', source: 'weekly',
    signal: '$19.50 off', low: false,
  },
  {
    id: 'gradualjoggers', product: 'G Gradual Stretch Golf Joggers', family: 'g-gradual-golf-joggers',
    store: 'Amazon', category: 'Apparel', price: 20, was: 30,
    url: 'https://www.amazon.com/dp/B0DNHG6NNL', source: 'weekly',
    signal: '$10 off', low: false,
  },
  {
    id: 'gradualpolo', product: 'G Gradual Printed Golf Polo', family: 'g-gradual-golf-polo',
    store: 'Amazon', category: 'Apparel', price: 9.5, was: 20,
    url: 'https://www.amazon.com/dp/B0F47Z45JG', source: 'weekly',
    signal: '$10.50 off', low: false,
  },
  {
    id: 'gradualquarterzip', product: 'G Gradual Quarter-Zip Athletic Pullover', family: 'g-gradual-quarter-zip',
    store: 'Amazon', category: 'Apparel', price: 16, was: 24,
    url: 'https://www.amazon.com/dp/B0DJVVNPPM', source: 'weekly',
    signal: '$8 off', low: false,
  },
  {
    id: 'rexingv1', product: 'Rexing V1 4K Dash Cam', family: 'rexing-v1',
    store: 'Amazon', category: 'Automotive', price: 69.5, was: 100,
    url: 'https://www.amazon.com/dp/B00X528FNE', source: 'weekly',
    signal: '$30.50 off', low: false,
  },
  {
    id: 'belkinmount', product: 'Belkin MagSafe Car Mount', family: 'belkin-magsafe-mount',
    store: 'Amazon', category: 'Automotive', price: 25, was: 30,
    url: 'https://www.amazon.com/dp/B0HJBK2L36', source: 'weekly',
    signal: '$5 off', low: false,
  },
  {
    id: 'aqarau400', product: 'Aqara U400 Smart Lock', family: 'aqara-u400',
    store: 'Amazon', category: 'Smart home', price: 200, was: 270,
    url: 'https://www.amazon.com/dp/B0FRS6T6HL', source: 'weekly',
    signal: '$70 off', low: false,
  },
  {
    id: 'huelblack', product: 'Huel Black Edition, 17 meals', family: 'huel-black-edition',
    store: 'Amazon', category: 'Groceries', price: 48, was: 60,
    url: 'https://www.amazon.com/dp/B085W7MZHR', source: 'weekly',
    signal: '$12 off', low: false,
  },
  {
    id: 'huanuodesk', product: 'HUANUO Compact Electric Standing Desk', family: 'huanuo-compact-desk',
    store: 'Amazon', category: 'Furniture', price: 80, was: 120,
    url: 'https://www.amazon.com/dp/B0DX6WZQKW', source: 'weekly',
    signal: '$40 off', low: false,
  },
  {
    id: 'echodotmax', product: 'Amazon Echo Dot Max', family: 'echo-dot-max',
    store: 'Amazon', category: 'Smart home', price: 50, was: 120,
    url: 'https://www.amazon.com/dp/B0D6SX8VLQ', source: 'weekly',
    signal: '$70 off', low: false,
  },
  {
    id: 'acerwebcam', product: 'Acer Aluminum 4K Webcam', family: 'acer-4k-webcam',
    store: 'Amazon', category: 'Computing', price: 43.5, was: 70,
    url: 'https://www.amazon.com/dp/B00605BYCW', source: 'weekly',
    signal: '$26.50 off', low: false,
  },
  {
    id: 'baseusvd1', product: 'Baseus VD1 Pro 4K Dual Dash Cam', family: 'baseus-vd1-pro',
    store: 'Amazon', category: 'Automotive', price: 110, was: 170,
    url: 'https://www.amazon.com/dp/B0GTLSK1CZ', source: 'weekly',
    signal: '$60 off', low: false,
  },
  {
    id: 'goveeupdown', product: 'Govee Matter UpDown Wall Light, 2-pack', family: 'govee-updown-light',
    store: 'Amazon', category: 'Smart home', price: 150, was: 230,
    url: 'https://www.amazon.com/dp/B0F3CQJZRQ', source: 'weekly',
    signal: '$80 off', low: false,
  },
  {
    id: 'huanuoarm', product: 'HUANUO FlowLift Pro Dual Monitor Arm', family: 'huanuo-flowlift-pro',
    store: 'Amazon', category: 'Furniture', price: 42.5, was: 60,
    url: 'https://www.amazon.com/dp/B0GK6DT5SF', source: 'weekly',
    signal: '$17.50 off', low: false,
  },
  {
    id: 'insmartscale', product: 'INSMART Smart Scale for Apple Health', family: 'apple-health-scale',
    store: 'Amazon', category: 'Health', price: 16.5, was: 25,
    url: 'https://www.amazon.com/dp/B0BS6FY627', source: 'weekly',
    signal: '$8.50 off', low: false,
  },
];

// Retailer comparisons are keyed by family so the UI can show both listings.
export const comparisons = [
  {
    id: 'airpods-pro-3', product: 'AirPods Pro 3', note: 'Amazon is $0.99 lower',
    offers: ['airpods3', 'airpods3bb'],
  },
  {
    id: 'fusiondock-ultra', product: 'iVANKY FusionDock Ultra', note: 'Same price; Best Buy needs no code',
    offers: ['fusiondock', 'fusiondockbb'],
  },
];
