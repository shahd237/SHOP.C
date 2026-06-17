import { Product } from '../core/models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 'p-001',
    name: 'Aria Wireless Over-Ear Headphones',
    slug: 'aria-wireless-over-ear-headphones',
    category: 'audio',
    price: 129.0,
    oldPrice: 179.0,
    rating: 4.6,
    reviewCount: 218,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&q=80',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&q=80'
    ],
    description:
      'Aria pairs 40mm titanium-coated drivers with active noise cancellation tuned for everyday commuting. The over-ear cups use memory foam with breathable mesh lining, and a 32-hour battery means you charge it twice a week, not twice a day.',
    shortDescription: 'Active noise cancellation with 32-hour battery life.',
    colors: ['#15161A', '#E5E3DD', '#8B5E3C'],
    stock: 24,
    isFeatured: true,
    discountPercent: 28,
    specs: [
      { label: 'Driver size', value: '40mm titanium-coated' },
      { label: 'Battery life', value: '32 hours (ANC on)' },
      { label: 'Connectivity', value: 'Bluetooth 5.3, 3.5mm jack' },
      { label: 'Weight', value: '254g' }
    ]
  },
  {
    id: 'p-002',
    name: 'Pulse True Wireless Earbuds',
    slug: 'pulse-true-wireless-earbuds',
    category: 'audio',
    price: 79.0,
    rating: 4.3,
    reviewCount: 156,
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=900&q=80',
      'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=900&q=80'
    ],
    description:
      'Pulse earbuds are built for motion: an IPX5 rating shrugs off sweat and rain, while ear tips in three sizes keep the fit locked during intervals. Touch controls handle calls and skips without reaching for your phone.',
    shortDescription: 'Sweat-resistant earbuds built for training.',
    colors: ['#15161A', '#FAFAF8'],
    stock: 41,
    isNew: true,
    specs: [
      { label: 'Battery life', value: '6h + 24h case' },
      { label: 'Water resistance', value: 'IPX5' },
      { label: 'Connectivity', value: 'Bluetooth 5.2' }
    ]
  },
  {
    id: 'p-003',
    name: 'Drift Bluetooth Speaker',
    slug: 'drift-bluetooth-speaker',
    category: 'audio',
    price: 59.0,
    oldPrice: 75.0,
    rating: 4.4,
    reviewCount: 92,
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=900&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=900&q=80'
    ],
    description:
      'A pocketable speaker with a 360-degree driver array so the room fills evenly no matter where you set it down. The silicone shell is IP67 rated, and a carabiner loop means it rides on a bag strap as easily as a counter.',
    shortDescription: 'Pocketable 360° sound, IP67 rated.',
    colors: ['#E8453C', '#15161A'],
    stock: 33,
    discountPercent: 21,
    specs: [
      { label: 'Battery life', value: '14 hours' },
      { label: 'Water resistance', value: 'IP67' },
      { label: 'Output', value: '20W' }
    ]
  },
  {
    id: 'p-004',
    name: 'Cadence Studio Headphones',
    slug: 'cadence-studio-headphones',
    category: 'audio',
    price: 219.0,
    rating: 4.8,
    reviewCount: 64,
    images: [
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=900&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900&q=80'
    ],
    description:
      'Reference-tuned for mixing and mastering, Cadence ships with a flat-response calibration profile and a detachable cable so it survives studio life. The headband distributes weight evenly for multi-hour sessions.',
    shortDescription: 'Studio-reference tuning for mixing and mastering.',
    colors: ['#15161A'],
    stock: 12,
    isFeatured: true,
    specs: [
      { label: 'Frequency response', value: '5Hz–40kHz' },
      { label: 'Impedance', value: '38 ohms' },
      { label: 'Cable', value: 'Detachable, 3m coiled' }
    ]
  },
  {
    id: 'p-005',
    name: 'Nimbus Mini Speaker',
    slug: 'nimbus-mini-speaker',
    category: 'audio',
    price: 39.0,
    rating: 4.1,
    reviewCount: 47,
    images: ['https://images.unsplash.com/photo-1589003077984-894e133dabab?w=900&q=80'],
    description:
      'Nimbus is the speaker you leave in the kitchen: small enough to tuck behind a fruit bowl, loud enough to fill it. Eight hours of playback means it outlasts dinner and the cleanup after.',
    shortDescription: 'Compact everyday speaker for small spaces.',
    colors: ['#FAFAF8', '#8B5E3C'],
    stock: 58,
    specs: [
      { label: 'Battery life', value: '8 hours' },
      { label: 'Output', value: '10W' }
    ]
  },
  {
    id: 'p-006',
    name: 'Echo Sport Earhooks',
    slug: 'echo-sport-earhooks',
    category: 'audio',
    price: 49.0,
    rating: 4.0,
    reviewCount: 38,
    images: ['https://images.unsplash.com/photo-1599669454699-248893623440?w=900&q=80'],
    description:
      'Open-ear hooks that rest above the canal so you hear traffic, treadmills, and training partners as clearly as your playlist. Built for runners who find sealed buds claustrophobic.',
    shortDescription: 'Open-ear design for situational awareness.',
    colors: ['#15161A', '#E8453C'],
    stock: 27,
    isNew: true,
    specs: [{ label: 'Battery life', value: '8 hours' }]
  },

  {
    id: 'p-007',
    name: 'Voyager Leather Sneaker',
    slug: 'voyager-leather-sneaker',
    category: 'footwear',
    price: 149.0,
    rating: 4.7,
    reviewCount: 312,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900&q=80',
      'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80'
    ],
    description:
      'Full-grain leather uppers sit on a recycled-rubber sole built for daily wear. A removable footbed breaks in fast, and the colorway is designed to age into character rather than show every scuff.',
    shortDescription: 'Full-grain leather, recycled-rubber outsole.',
    colors: ['#FAFAF8', '#15161A', '#8B5E3C'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    stock: 19,
    isFeatured: true,
    specs: [
      { label: 'Upper', value: 'Full-grain leather' },
      { label: 'Sole', value: 'Recycled rubber' }
    ]
  },
  {
    id: 'p-008',
    name: 'Stride Knit Runner',
    slug: 'stride-knit-runner',
    category: 'footwear',
    price: 89.0,
    oldPrice: 110.0,
    rating: 4.5,
    reviewCount: 201,
    images: [
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=900&q=80',
      'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=900&q=80'
    ],
    description:
      'A one-piece knit upper flexes with your foot instead of against it, and a dual-density midsole softens heel strike without feeling mushy on toe-off. Built for the days you run more than you planned to.',
    shortDescription: 'One-piece knit upper, dual-density midsole.',
    colors: ['#15161A', '#E8453C', '#FAFAF8'],
    sizes: ['38', '39', '40', '41', '42', '43'],
    stock: 34,
    discountPercent: 19,
    specs: [{ label: 'Upper', value: 'Engineered knit' }]
  },
  {
    id: 'p-009',
    name: 'Harbor Canvas Low-Top',
    slug: 'harbor-canvas-low-top',
    category: 'footwear',
    price: 69.0,
    rating: 4.2,
    reviewCount: 88,
    images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=80'],
    description:
      'A heavyweight canvas low-top with a vulcanized sole that holds up to skate parks and sidewalks equally well. Simple, durable, and breaks in soft.',
    shortDescription: 'Heavyweight canvas, vulcanized sole.',
    colors: ['#FAFAF8', '#15161A'],
    sizes: ['38', '39', '40', '41', '42'],
    stock: 45,
    specs: [{ label: 'Upper', value: 'Heavyweight canvas' }]
  },
  {
    id: 'p-010',
    name: 'Summit Trail Boot',
    slug: 'summit-trail-boot',
    category: 'footwear',
    price: 179.0,
    rating: 4.6,
    reviewCount: 73,
    images: ['https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=900&q=80'],
    description:
      'Waterproof membrane construction with a lugged grip sole rated for wet rock and loose scree. Ankle support is firm without restricting stride on flatter sections.',
    shortDescription: 'Waterproof, lugged grip sole for trail use.',
    colors: ['#8B5E3C', '#15161A'],
    sizes: ['40', '41', '42', '43', '44', '45'],
    stock: 16,
    isNew: true,
    specs: [
      { label: 'Waterproofing', value: 'Membrane lined' },
      { label: 'Sole', value: 'Lugged rubber' }
    ]
  },
  {
    id: 'p-011',
    name: 'Pace Performance Trainer',
    slug: 'pace-performance-trainer',
    category: 'footwear',
    price: 119.0,
    rating: 4.4,
    reviewCount: 130,
    images: ['https://images.unsplash.com/photo-1539185441755-769473a23570?w=900&q=80'],
    description:
      'A responsive foam stack tuned for tempo runs, with a wider forefoot to let toes splay naturally under load. Lightweight enough for race day, durable enough for the weeks of training before it.',
    shortDescription: 'Responsive foam, wide forefoot fit.',
    colors: ['#E8453C', '#15161A'],
    sizes: ['39', '40', '41', '42', '43'],
    stock: 22,
    specs: [{ label: 'Stack height', value: '32mm heel / 26mm forefoot' }]
  },
  {
    id: 'p-012',
    name: 'Quay Slip-On',
    slug: 'quay-slip-on',
    category: 'footwear',
    price: 54.0,
    rating: 4.0,
    reviewCount: 56,
    images: ['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=900&q=80'],
    description:
      'No laces, no fuss. A stretch-knit collar holds the slip-on snug while a contoured insole keeps all-day wear comfortable.',
    shortDescription: 'Lace-free slip-on with stretch collar.',
    colors: ['#FAFAF8', '#8B5E3C'],
    sizes: ['38', '39', '40', '41', '42'],
    stock: 39,
    specs: [{ label: 'Closure', value: 'Slip-on, stretch knit' }]
  },

  {
    id: 'p-013',
    name: 'Atlas Leather Tote',
    slug: 'atlas-leather-tote',
    category: 'bags',
    price: 159.0,
    rating: 4.7,
    reviewCount: 94,
    images: [
      'https://images.unsplash.com/photo-1547949003-9792a18a2645?w=900&q=80',
      'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=900&q=80'
    ],
    description:
      'Vegetable-tanned leather develops a richer patina with use, and the structured base keeps its shape whether you carry a laptop or groceries. A zip pocket inside keeps small things from disappearing.',
    shortDescription: 'Vegetable-tanned leather, structured base.',
    colors: ['#8B5E3C', '#15161A'],
    stock: 21,
    isFeatured: true,
    specs: [
      { label: 'Material', value: 'Vegetable-tanned leather' },
      { label: 'Capacity', value: '18L' }
    ]
  },
  {
    id: 'p-014',
    name: 'Transit Laptop Backpack',
    slug: 'transit-laptop-backpack',
    category: 'bags',
    price: 99.0,
    oldPrice: 125.0,
    rating: 4.5,
    reviewCount: 167,
    images: ['https://images.unsplash.com/photo-1622560480605-d83c853bc935?w=900&q=80'],
    description:
      'A padded 16-inch laptop sleeve sits in its own compartment away from the rest of your load, and the back panel ventilates so it doesn\'t feel like a heat pack on warm commutes. Water-resistant fabric handles light rain without a cover.',
    shortDescription: 'Padded 16" sleeve, water-resistant shell.',
    colors: ['#15161A', '#FAFAF8'],
    stock: 28,
    discountPercent: 20,
    specs: [
      { label: 'Laptop fit', value: 'Up to 16"' },
      { label: 'Capacity', value: '24L' }
    ]
  },
  {
    id: 'p-015',
    name: 'Ferry Crossbody Bag',
    slug: 'ferry-crossbody-bag',
    category: 'bags',
    price: 49.0,
    rating: 4.2,
    reviewCount: 71,
    images: ['https://images.unsplash.com/photo-1559563458-527698bf5295?w=900&q=80'],
    description:
      'A minimal crossbody sized for a phone, cards, and keys, nothing more. The strap is adjustable enough to wear across the body or short on the shoulder.',
    shortDescription: 'Minimal crossbody for daily essentials.',
    colors: ['#E8453C', '#15161A', '#8B5E3C'],
    stock: 44,
    isNew: true,
    specs: [{ label: 'Capacity', value: '2L' }]
  },
  {
    id: 'p-016',
    name: 'Basecamp Duffel 45L',
    slug: 'basecamp-duffel-45l',
    category: 'bags',
    price: 119.0,
    rating: 4.6,
    reviewCount: 58,
    images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=900&q=80'],
    description:
      'Tarpaulin-coated base resists abrasion when set down on wet pavement or rock, and dual carry handles plus a removable strap mean it works as a duffel or a backpack depending on the day.',
    shortDescription: 'Tarpaulin base, convertible carry options.',
    colors: ['#15161A', '#8B5E3C'],
    stock: 17,
    specs: [{ label: 'Capacity', value: '45L' }]
  },
  {
    id: 'p-017',
    name: 'Folio Card Wallet',
    slug: 'folio-card-wallet',
    category: 'bags',
    price: 29.0,
    rating: 4.3,
    reviewCount: 112,
    images: ['https://images.unsplash.com/photo-1627123424574-724758594e93?w=900&q=80'],
    description:
      'Slim enough to disappear in a front pocket, with a single bill slot and four card sleeves that hold their grip after years of use rather than loosening.',
    shortDescription: 'Slim profile, four card sleeves.',
    colors: ['#15161A', '#8B5E3C'],
    stock: 63,
    specs: [{ label: 'Material', value: 'Top-grain leather' }]
  },

  {
    id: 'p-018',
    name: 'Meridian Automatic Watch',
    slug: 'meridian-automatic-watch',
    category: 'watches',
    price: 349.0,
    rating: 4.8,
    reviewCount: 45,
    images: [
      'https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=900&q=80',
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80'
    ],
    description:
      'A self-winding mechanical movement visible through a sapphire case back, set in brushed stainless steel. No battery, no app pairing, just a movement that keeps running as long as you wear it.',
    shortDescription: 'Self-winding movement, sapphire case back.',
    colors: ['#15161A', '#8B5E3C'],
    stock: 9,
    isFeatured: true,
    specs: [
      { label: 'Movement', value: 'Automatic, 21 jewels' },
      { label: 'Case', value: 'Stainless steel, 40mm' },
      { label: 'Water resistance', value: '100m' }
    ]
  },
  {
    id: 'p-019',
    name: 'Solstice Chronograph',
    slug: 'solstice-chronograph',
    category: 'watches',
    price: 229.0,
    oldPrice: 280.0,
    rating: 4.5,
    reviewCount: 81,
    images: ['https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80'],
    description:
      'Three sub-dials track elapsed time to the tenth of a second, set against a sunburst dial that shifts tone with the light. A quartz movement keeps it accurate without the upkeep of mechanical.',
    shortDescription: 'Quartz chronograph, sunburst dial.',
    colors: ['#15161A', '#FAFAF8'],
    stock: 23,
    discountPercent: 18,
    specs: [
      { label: 'Movement', value: 'Quartz chronograph' },
      { label: 'Case', value: 'Stainless steel, 42mm' }
    ]
  },
  {
    id: 'p-020',
    name: 'Fieldday Canvas Watch',
    slug: 'fieldday-canvas-watch',
    category: 'watches',
    price: 89.0,
    rating: 4.1,
    reviewCount: 39,
    images: ['https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=900&q=80'],
    description:
      'A canvas strap and matte dial built for trail use rather than dress occasions. Lightweight enough to forget you\'re wearing it on long days outside.',
    shortDescription: 'Canvas strap, matte dial, built for outdoors.',
    colors: ['#8B5E3C', '#15161A'],
    stock: 31,
    isNew: true,
    specs: [{ label: 'Case', value: 'Aluminum, 38mm' }]
  },
  {
    id: 'p-021',
    name: 'Lumen Minimalist Watch',
    slug: 'lumen-minimalist-watch',
    category: 'watches',
    price: 139.0,
    rating: 4.4,
    reviewCount: 67,
    images: ['https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=900&q=80'],
    description:
      'No numerals, no clutter, just two hands against a brushed dial. A design built around the idea that a watch should be glanced at, not studied.',
    shortDescription: 'Numeral-free dial, brushed finish.',
    colors: ['#FAFAF8', '#15161A'],
    stock: 26,
    specs: [{ label: 'Case', value: 'Stainless steel, 36mm' }]
  },
  {
    id: 'p-022',
    name: 'Dune Diver Watch',
    slug: 'dune-diver-watch',
    category: 'watches',
    price: 199.0,
    rating: 4.6,
    reviewCount: 52,
    images: ['https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=900&q=80'],
    description:
      'Rated to 200m with a unidirectional bezel for tracking dive time, and a lume-coated dial that stays legible well after the surface light fades.',
    shortDescription: '200m water resistance, luminous dial.',
    colors: ['#15161A', '#8B5E3C'],
    stock: 14,
    specs: [
      { label: 'Water resistance', value: '200m' },
      { label: 'Bezel', value: 'Unidirectional, 120-click' }
    ]
  },

  {
    id: 'p-023',
    name: 'Apex Pro Controller',
    slug: 'apex-pro-controller',
    category: 'gaming',
    price: 79.0,
    rating: 4.7,
    reviewCount: 289,
    images: [
      'https://images.unsplash.com/photo-1592840496694-26d035b52b48?w=900&q=80',
      'https://images.unsplash.com/photo-1592840062661-a5a7f78e2056?w=900&q=80'
    ],
    description:
      'Hall-effect sticks eliminate drift over years of use, and remappable back paddles shave milliseconds off your reaction time. A 20-hour battery means it survives a weekend tournament on one charge.',
    shortDescription: 'Hall-effect sticks, remappable paddles.',
    colors: ['#15161A', '#FAFAF8'],
    stock: 37,
    isFeatured: true,
    specs: [
      { label: 'Sticks', value: 'Hall-effect, drift-resistant' },
      { label: 'Battery life', value: '20 hours' }
    ]
  },
  {
    id: 'p-024',
    name: 'Vantage Mechanical Keyboard',
    slug: 'vantage-mechanical-keyboard',
    category: 'gaming',
    price: 129.0,
    oldPrice: 159.0,
    rating: 4.6,
    reviewCount: 145,
    images: ['https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=900&q=80'],
    description:
      'Hot-swappable switches mean you can change the feel without a soldering iron, and per-key RGB is driven by onboard memory so your profile travels without software running in the background.',
    shortDescription: 'Hot-swappable switches, per-key RGB.',
    colors: ['#15161A'],
    stock: 18,
    discountPercent: 19,
    specs: [
      { label: 'Switches', value: 'Hot-swappable mechanical' },
      { label: 'Connectivity', value: 'USB-C wired, 2.4GHz wireless' }
    ]
  },
  {
    id: 'p-025',
    name: 'Vector Gaming Mouse',
    slug: 'vector-gaming-mouse',
    category: 'gaming',
    price: 59.0,
    rating: 4.5,
    reviewCount: 178,
    images: ['https://images.unsplash.com/photo-1527814050087-3793815479db?w=900&q=80'],
    description:
      'A 26,000 DPI optical sensor and sub-60g body built for flick shots, with a PTFE skate underside that glides instead of catching on fabric pads.',
    shortDescription: '26,000 DPI sensor, sub-60g body.',
    colors: ['#15161A', '#E8453C'],
    stock: 42,
    isNew: true,
    specs: [
      { label: 'Sensor', value: '26,000 DPI optical' },
      { label: 'Weight', value: '58g' }
    ]
  },
  {
    id: 'p-026',
    name: 'Horizon Gaming Headset',
    slug: 'horizon-gaming-headset',
    category: 'gaming',
    price: 99.0,
    rating: 4.4,
    reviewCount: 96,
    images: ['https://images.unsplash.com/photo-1599669454699-248893623440?w=900&q=80'],
    description:
      'Spatial audio places footsteps with enough precision to matter competitively, and a boom mic with active noise cancellation keeps your team from hearing your keyboard.',
    shortDescription: 'Spatial audio, noise-cancelling boom mic.',
    colors: ['#15161A', '#E8453C'],
    stock: 29,
    specs: [{ label: 'Audio', value: 'Spatial, 7.1 virtual surround' }]
  },

  {
    id: 'p-027',
    name: 'Drift Oversized Hoodie',
    slug: 'drift-oversized-hoodie',
    category: 'apparel',
    price: 69.0,
    rating: 4.5,
    reviewCount: 134,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&q=80'
    ],
    description:
      'A heavyweight 420gsm fleece with a brushed interior that holds its loft through repeated washes. Cut oversized through the body with a slightly dropped shoulder.',
    shortDescription: 'Heavyweight 420gsm fleece, oversized cut.',
    colors: ['#15161A', '#FAFAF8', '#8B5E3C'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    stock: 52,
    isFeatured: true,
    specs: [{ label: 'Fabric', value: '420gsm cotton fleece' }]
  },
  {
    id: 'p-028',
    name: 'Field Cotton Overshirt',
    slug: 'field-cotton-overshirt',
    category: 'apparel',
    price: 79.0,
    oldPrice: 95.0,
    rating: 4.3,
    reviewCount: 67,
    images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=900&q=80'],
    description:
      'A midweight cotton twill overshirt that layers over a tee in spring and under a coat in winter. Two chest pockets close with corozo buttons that won\'t crack with wear.',
    shortDescription: 'Midweight cotton twill, two chest pockets.',
    colors: ['#8B5E3C', '#15161A'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 24,
    discountPercent: 17,
    specs: [{ label: 'Fabric', value: 'Cotton twill' }]
  },
  {
    id: 'p-029',
    name: 'Tempo Performance Tee',
    slug: 'tempo-performance-tee',
    category: 'apparel',
    price: 35.0,
    rating: 4.2,
    reviewCount: 198,
    images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&q=80'],
    description:
      'A moisture-wicking blend that stays light through sweat without clinging, with flatlock seams placed to avoid chafing on long runs.',
    shortDescription: 'Moisture-wicking, flatlock seams.',
    colors: ['#15161A', '#FAFAF8', '#E8453C'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 71,
    isNew: true,
    specs: [{ label: 'Fabric', value: 'Polyester-elastane blend' }]
  },
  {
    id: 'p-030',
    name: 'Wharf Denim Jacket',
    slug: 'wharf-denim-jacket',
    category: 'apparel',
    price: 99.0,
    rating: 4.6,
    reviewCount: 88,
    images: ['https://images.unsplash.com/photo-1601333144130-8cbb312386b6?w=900&q=80'],
    description:
      'Selvedge denim that softens and fades with wear, cut with a slightly cropped body and original-fit sleeves. Built to be the jacket you reach for first.',
    shortDescription: 'Selvedge denim, cropped body.',
    colors: ['#15161A'],
    sizes: ['S', 'M', 'L', 'XL'],
    stock: 19,
    specs: [{ label: 'Fabric', value: '13oz selvedge denim' }]
  },
  {
    id: 'p-031',
    name: 'Ridge Cargo Pants',
    slug: 'ridge-cargo-pants',
    category: 'apparel',
    price: 75.0,
    rating: 4.4,
    reviewCount: 112,
    images: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=900&q=80'],
    description:
      'Ripstop cotton cargo pants with a tapered leg so the silhouette stays clean despite six functional pockets. A gusseted crotch adds range of motion for actual use, not just looks.',
    shortDescription: 'Ripstop cotton, tapered leg, six pockets.',
    colors: ['#8B5E3C', '#15161A', '#FAFAF8'],
    sizes: ['28', '30', '32', '34', '36'],
    stock: 33,
    specs: [{ label: 'Fabric', value: 'Ripstop cotton' }]
  },
  {
    id: 'p-032',
    name: 'Crest Wool Beanie',
    slug: 'crest-wool-beanie',
    category: 'apparel',
    price: 25.0,
    rating: 4.5,
    reviewCount: 156,
    images: ['https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=900&q=80'],
    description:
      'Merino wool knit that insulates without itching, ribbed for a snug fit that doesn\'t loosen by the third wear.',
    shortDescription: 'Merino wool, ribbed snug fit.',
    colors: ['#15161A', '#8B5E3C', '#E8453C'],
    stock: 64,
    specs: [{ label: 'Fabric', value: 'Merino wool' }]
  }
];
