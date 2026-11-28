// Price snapshot read on 2026-11-28 at 13:12 UTC from the named public deal sources.
// `was` is the usual/list price shown by that source; the interface calculates every discount.
const CNN = 'https://www.cnn.com/cnn-underscored/deals/best-black-friday-deals-2026-11-28';
const ZDNET = 'https://www.zdnet.com/news-live/black-friday-live-blog-11-28-2026/';
const CHECKED = '2026-11-28T13:12:29Z';

export const deals = [
  {
    id: 'airpods-pro-3-amazon', family: 'airpods-pro-3', title: 'Apple AirPods Pro 3', store: 'Amazon', category: 'Audio', icon: 'audio',
    price: 149, was: 249, url: 'https://www.amazon.com/dp/B0FQFB8FMG', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN, extraSource: { name: 'ZDNET', url: ZDNET },
    verdict: 'New low', evidence: '$100 off; CNN and ZDNET both call this a new all-time low.', condition: 'Select colors; price can change.', score: 99
  },
  {
    id: 'noco-gb40-amazon', family: 'noco-gb40', title: 'NOCO Boost Plus GB40 Jump Starter', store: 'Amazon', category: 'Tools', icon: 'tools',
    price: 50, was: 100, url: 'https://www.amazon.com/NOCO-GB40-UltraSafe-Lithium-Starter/dp/B015TKUPIC', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'CNN reports the best price ever and a limited-time 50% saving.', condition: 'Limited-time offer; while supplies last.', score: 98
  },
  {
    id: 'dewalt-drill-amazon', family: 'dewalt-drill', title: 'DeWalt 20V Max Cordless Drill Driver Set', store: 'Amazon', category: 'Tools', icon: 'tools',
    price: 99, was: 179, url: 'https://www.amazon.com/DEWALT-Cordless-Battery-Included-DCD777D1/dp/B0C3TGRLLM', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'Returns to the year’s lowest price; $26 below the October Prime Day deal.', condition: 'Battery and charger included.', score: 91
  },
  {
    id: 'dewalt-drill-lowes', family: 'dewalt-drill', title: 'DeWalt 20V Max Cordless Drill Driver Set', store: "Lowe's", category: 'Tools', icon: 'tools',
    price: 99, was: 179, url: 'https://www.lowes.com/pd/DEWALT-20-volt-Max-Brushless-Drill-1-Battery-Included-Charger-Included-and-Soft-Bag-included/5014148635', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'Matches Amazon at the year’s lowest price reported by CNN.', condition: 'Battery and charger included.', score: 97
  },
  {
    id: 'shark-turboblade-amazon', family: 'shark-turboblade', title: 'Shark TurboBlade Cool + Heat Fan', store: 'Amazon', category: 'Home', icon: 'home',
    price: 200, was: 400, url: 'https://www.amazon.com/dp/B0FM9CR2RF', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: '$80 below the previous markdown for this heater and cooling fan.', condition: 'Charcoal color shown in source.', score: 95
  },
  {
    id: 'bose-qc2-amazon', family: 'bose-qc2', title: 'Bose QuietComfort Headphones (2nd Gen)', store: 'Amazon', category: 'Audio', icon: 'audio',
    price: 199, was: 359, url: 'https://www.amazon.com/dp/B0GXW4L6TX', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'CNN identifies an all-time-low markdown, up to 44% off.', condition: 'Starting price across variants.', score: 92
  },
  {
    id: 'bose-qc2-bestbuy', family: 'bose-qc2', title: 'Bose QuietComfort Headphones (2nd Gen)', store: 'Best Buy', category: 'Audio', icon: 'audio',
    price: 199, was: 359, url: 'https://www.bestbuy.com/product/bose-quietcomfort-headphones-2nd-gen-wireless-over-ear-active-noise-cancelling-immersive-audio-usb-c-charging-dewdrop-mint/J7C5V6W7PR/sku/6683753', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'Same $199 all-time low as Amazon; source links Dewdrop Mint.', condition: 'Dewdrop Mint linked by the source.', score: 96
  },
  {
    id: 'airtag-2-amazon', family: 'airtag-2', title: 'Apple AirTag (2nd Gen)', store: 'Amazon', category: 'Smart home', icon: 'home',
    price: 18, was: 29, url: 'https://www.amazon.com/Apple-AirTag-2nd-Generation-Precision/dp/B0GJTFXNRX', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'CNN reports a new all-time low for Apple’s latest tracker.', condition: 'Single tracker; price may vary by pack.', score: 90
  },
  {
    id: 'watch-12-amazon', family: 'watch-12', title: 'Apple Watch Series 12', store: 'Amazon', category: 'Wearables', icon: 'wearable',
    price: 299, was: 399, url: 'https://www.amazon.com/Apple-Watch-Smartwatch-Bronze-Aluminum/dp/B0HJ9ZXCSD', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'New all-time lows across colors; $30 below previous cuts.', condition: 'Starting price; 42mm and 46mm variants.', score: 93
  },
  {
    id: 'sonos-beam-sonos', family: 'sonos-beam', title: 'Sonos Beam Soundbar (2nd Gen)', store: 'Sonos', category: 'Audio', icon: 'audio',
    price: 339, was: 449, url: 'https://www.sonos.com/en-us/shop/beam-black', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'CNN calls this a new low price; direct store price is $339.', condition: 'Black finish; Dolby Atmos.', score: 94
  },
  {
    id: 'samsung-m80h-amazon', family: 'samsung-m80h', title: 'Samsung 65-inch M80H Mini-LED Smart TV', store: 'Amazon', category: 'TV', icon: 'tv',
    price: 498, was: 698, url: 'https://www.amazon.com/Samsung-65-Inch-Class-Smart-Model/dp/B0GP93ZMTX', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: '$50 below the previous Labor Day sale price, per CNN.', condition: '2026 65-inch model.', score: 91
  },
  {
    id: 'macbook-air-m5-amazon', family: 'macbook-air-m5', title: 'Apple MacBook Air 13-inch (M5, 16GB/512GB)', store: 'Amazon', category: 'Computing', icon: 'computing',
    price: 999, was: 1299, url: 'https://www.amazon.com/Apple-2026-MacBook-13-inch-Laptop/dp/B0GR1JTFP8', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: 'Second-highest discount of the year; $50 below the prior markdown.', condition: 'M5, 16GB RAM, 512GB SSD.', score: 92
  },
  {
    id: 'ember-mug-3-amazon', family: 'ember-mug-3', title: 'Ember Mug 3 Smart Mug', store: 'Amazon', category: 'Kitchen', icon: 'kitchen',
    price: 90, was: 130, url: 'https://www.amazon.com/dp/B0HJ95MZ6W', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: 'First sale; at least 30% off across all 11 size/color combinations.', condition: 'Starting price; dishwasher-safe model.', score: 89
  },
  {
    id: 'anker-nano-amazon', family: 'anker-nano', title: 'Anker Nano 45W USB-C Wall Charger', store: 'Amazon', category: 'Computing', icon: 'computing',
    price: 26, was: 40, url: 'https://www.amazon.com/Anker-Charging-Recognition-Foldable-Included/dp/B0G1MRLXMV', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'New low', evidence: 'Lowest price of the year at Amazon, according to CNN.', condition: 'Prime membership required for this price.', score: 88
  },
  {
    id: 'ipad-11-amazon', family: 'ipad-11', title: 'Apple iPad 11-inch (A16, 128GB)', store: 'Amazon', category: 'Computing', icon: 'computing',
    price: 379, was: 449, url: 'https://www.amazon.com/Apple-iPad-11-inch-Display-All-Day/dp/B0DZ77D5HL', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: '$70 off; best discount since June, per CNN.', condition: 'Starting price across colors.', score: 87
  },
  {
    id: 'hoka-bondi-hoka', family: 'hoka-bondi', title: "Hoka Men's Bondi 9 Running Shoes", store: 'Hoka', category: 'Footwear', icon: 'fashion',
    price: 140, was: 175, url: 'https://www.hoka.com/en/us/mens-everyday-running-shoes/bondi-9/1162011.html?dwvar_1162011_color=GYZ&dwvar_1162011_width=Regular&dwvar_1162011_size=15', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: 'Year’s best price reported by CNN; $35 below usual.', condition: 'Select colors and sizes.', score: 86
  },
  {
    id: 'hoka-bondi-rei', family: 'hoka-bondi', title: "Hoka Men's Bondi 9 Running Shoes", store: 'REI', category: 'Footwear', icon: 'fashion',
    price: 140, was: 175, url: 'https://www.rei.com/product/242684/hoka-bondi-9-road-running-shoes-mens', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: 'Matches Hoka direct at the year’s best reported price.', condition: 'Select colors and sizes.', score: 85
  },
  {
    id: 'north-face-frost-northface', family: 'north-face-frost', title: 'The North Face Women’s Frost Fall Hooded Jacket', store: 'The North Face', category: 'Fashion', icon: 'fashion',
    price: 224, was: 280, url: 'https://www.thenorthface.com/en-us/p/womens/womens-jackets-and-vests/womens-insulated-and-down-299277/womens-frost-fall-hooded-jacket-NF0A8DP0', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: 'First sale since last Black Friday, according to CNN.', condition: 'Select colors; water-repellent down fill.', score: 84
  },
  {
    id: 'switch-2-amazon', family: 'switch-2', title: "Nintendo Switch 2 + Mario Kart World Bundle", store: 'Amazon', category: 'Gaming', icon: 'gaming',
    price: 499, was: 550, url: 'https://www.amazon.com/dp/B0HGHB3V16', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Bundle value', evidence: 'Only 9% off, but includes three months of Nintendo Online.', condition: 'Console, Mario Kart World and 3 months Online.', score: 83
  },
  {
    id: 'shark-turboblade-bestbuy', family: 'shark-turboblade', title: 'Shark TurboBlade Cool + Heat Fan', store: 'Best Buy', category: 'Home', icon: 'home',
    price: 210, was: 350, url: 'https://www.bestbuy.com/product/shark-turboblade-cool-heat-bladeless-tower-fan-heater-white/JXJVXL2KGZ/sku/6687947', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: '40% off the source’s $350 usual price; $10 above Amazon.', condition: 'White finish linked by the source.', score: 80
  },
  {
    id: 'anker-nano-anker', family: 'anker-nano', title: 'Anker Nano 45W USB-C Wall Charger', store: 'Anker', category: 'Computing', icon: 'computing',
    price: 26, was: 30, url: 'https://www.anker.com/products/a121d-45w-usb-c-fast-charger-foldable-plug-compact?variant=46070529196182', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Strong', evidence: 'Matches Amazon’s sale price; the source requires an on-page coupon.', condition: 'Clip the on-page coupon.', score: 78
  },
  {
    id: 'ipad-11-bestbuy', family: 'ipad-11', title: 'Apple iPad 11-inch (A16, 128GB)', store: 'Best Buy', category: 'Computing', icon: 'computing',
    price: 399, was: 499, url: 'https://www.bestbuy.com/product/apple-11-inch-ipad-a16-chip-with-wi-fi-128gb-blue/JJGCQG36LS', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Routine', evidence: '20% off, but $20 more than Amazon for the same capacity.', condition: 'Blue, Wi-Fi, 128GB.', score: 72
  },
  {
    id: 'switch-2-bestbuy', family: 'switch-2', title: "Nintendo Switch 2 + Mario Kart World Bundle", store: 'Best Buy', category: 'Gaming', icon: 'gaming',
    price: 500, was: 550, url: 'https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Routine', evidence: '9% off and $1 above Amazon; value is the included game/service.', condition: 'Console, Mario Kart World and 3 months Online.', score: 68
  },
  {
    id: 'switch-2-target', family: 'switch-2', title: "Nintendo Switch 2 + Mario Kart World Bundle", store: 'Target', category: 'Gaming', icon: 'gaming',
    price: 500, was: 550, url: 'https://www.target.com/p/nintendo-switch-2-mario-kart-world-bundle/-/A-1013129025', checked: CHECKED,
    source: 'CNN Underscored', sourceUrl: CNN,
    verdict: 'Routine', evidence: '9% off and $1 above Amazon; shop here only for convenience.', condition: 'Console, Mario Kart World and 3 months Online.', score: 67
  }
];

export const storeColors = {
  Amazon: '#ff9900', 'Best Buy': '#3155ff', "Lowe's": '#174a7e', Anker: '#2a9d8f', Hoka: '#3155ff',
  REI: '#2f7d4a', 'The North Face': '#171914', Target: '#e5383b', Sonos: '#6c5ce7'
};
