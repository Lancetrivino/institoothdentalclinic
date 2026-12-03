// Services and prices, copied from the clinic's price board (confirmed with the client, Dec 2026).
// One source of truth: the nav menus, service pages, price list and booking form all read from here.
// "from: true" means the board says "starts at".

export const categories = [
  {
    slug: 'general-dentistry',
    name: 'General Dentistry',
    blurb: 'Everyday care to keep your teeth healthy and small problems small.',
    services: [
      {
        slug: 'oral-prophylaxis',
        name: 'Oral Prophylaxis (Cleaning)',
        description: 'Professional cleaning that removes plaque and tartar, plus a check of your teeth and gums.',
        prices: [{ label: 'Cleaning', amount: 1000, from: true }],
      },
      {
        slug: 'restoration',
        name: 'Restoration (Pasta)',
        description: 'Tooth-coloured fillings that repair cavities and small chips.',
        prices: [{ label: 'Per tooth', amount: 1000, from: true }],
      },
      {
        slug: 'extraction',
        name: 'Extraction (Bunot)',
        description: 'Careful, comfortable removal of a tooth that can’t be saved.',
        prices: [{ label: 'Per tooth', amount: 1000, from: true }],
      },
    ],
  },
  {
    slug: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    blurb: 'Brighter, more even smiles with veneers and whitening.',
    services: [
      {
        slug: 'veneers',
        name: 'Veneers',
        description:
          'Thin shells bonded to the front of your teeth to fix chips, gaps and stains. Choose from four materials.',
        unit: 'tooth',
        prices: [
          { label: 'Direct Veneers', amount: 2000 },
          { label: 'Ceramage', amount: 3000 },
          { label: 'EMAX', amount: 6500 },
          { label: 'Zirconia', amount: 7000 },
        ],
      },
      {
        slug: 'tooth-whitening',
        name: 'Tooth Whitening',
        description: 'In-clinic whitening that lifts stains for a brighter smile.',
        prices: [{ label: 'Whitening', amount: 2500, from: true }],
      },
    ],
  },
  {
    slug: 'orthodontics',
    name: 'Orthodontics',
    blurb: 'Straighter teeth and a better bite.',
    services: [
      {
        slug: 'braces',
        name: 'Braces',
        description: 'Gradually move teeth into place for a straighter smile and a healthier bite.',
        prices: [{ label: 'Braces', amount: 35000, from: true }],
      },
      {
        // TODO(client): confirm which category TMD treatment belongs under.
        slug: 'tmd-treatment',
        name: 'TMD Treatment',
        description: 'Treatment for jaw joint pain, clicking and trouble opening the mouth.',
        prices: [{ label: 'Treatment', amount: 35000, from: true }],
      },
    ],
  },
  {
    slug: 'oral-surgery',
    name: 'Oral Surgery',
    blurb: 'Surgical care, done gently.',
    services: [
      {
        slug: 'wisdom-tooth-surgery',
        name: 'Wisdom Tooth Surgery',
        description: 'Removal of impacted or problem wisdom teeth.',
        prices: [{ label: 'Per tooth', amount: 5000, from: true }],
      },
    ],
  },
  {
    slug: 'prosthodontics',
    name: 'Prosthodontics',
    blurb: 'Crowns, bridges and dentures made in our in-house lab.',
    services: [
      {
        slug: 'crowns-and-bridge',
        name: 'Crowns and Bridge',
        description: 'Caps that restore broken teeth, and bridges that replace missing ones. Made in our own lab.',
        unit: 'tooth',
        prices: [
          { label: 'Plastic Hybrid (PMMA)', amount: 1500 },
          { label: 'Porcelain', amount: 5000 },
          { label: 'Tilites', amount: 6500 },
          { label: 'Zirconia', amount: 7500 },
        ],
      },
      {
        slug: 'dentures',
        name: 'Dentures (Pustiso)',
        description: 'Removable replacements for missing teeth, upper or lower. Prices are per arch.',
        unit: 'arch',
        prices: [
          { label: 'Acrylic Denture (Up/Down)', amount: 10000 },
          { label: 'US Processed (Up/Down)', amount: 14000 },
          { label: 'Flexible Denture (Up/Down)', amount: 15000 },
          { label: 'Ivocap Denture (Up/Down)', amount: 30000 },
        ],
      },
    ],
  },
  {
    slug: 'endodontics',
    name: 'Endodontics',
    blurb: 'Saving infected or badly damaged teeth.',
    services: [
      {
        slug: 'root-canal-treatment',
        name: 'Root Canal Treatment',
        description: 'Removes infection from inside the tooth so you can keep it.',
        unit: 'canal',
        prices: [{ label: 'Per canal', amount: 10000, from: true }],
      },
    ],
  },
]

// The price list page mirrors the board's own grouping.
export const priceBoard = [
  {
    title: 'Veneers',
    unit: 'tooth',
    items: [
      ['Direct Veneers', 2000],
      ['Ceramage', 3000],
      ['EMAX', 6500],
      ['Zirconia', 7000],
    ],
  },
  {
    title: 'Crowns and Bridge',
    unit: 'tooth',
    items: [
      ['Plastic Hybrid (PMMA)', 1500],
      ['Porcelain', 5000],
      ['Tilites', 6500],
      ['Zirconia', 7500],
    ],
  },
  {
    title: 'Dentures (Pustiso)',
    unit: 'arch',
    items: [
      ['Acrylic Denture (Up/Down)', 10000],
      ['US Processed (Up/Down)', 14000],
      ['Flexible Denture (Up/Down)', 15000],
      ['Ivocap Denture (Up/Down)', 30000],
    ],
  },
  {
    title: 'Other Services',
    from: true,
    items: [
      ['Oral Prophylaxis (Cleaning)', 1000],
      ['Extraction (Bunot)', 1000],
      ['Wisdom Tooth Surgery', 5000],
      ['Root Canal Treatment', 10000, 'canal'],
      ['Restoration (Pasta)', 1000],
      ['Tooth Whitening', 2500],
      ['Braces', 35000],
      ['TMD Treatment', 35000],
    ],
  },
]

export const peso = (n) => `₱${n.toLocaleString('en-PH')}`

export const priceText = (p, unit) =>
  `${p.from ? 'Starts at ' : ''}${peso(p.amount)}${unit ? ` / ${unit}` : ''}`

export const startingPrice = (service) => {
  const min = Math.min(...service.prices.map((p) => p.amount))
  return `Starts at ${peso(min)}${service.unit ? ` / ${service.unit}` : ''}`
}

// Flat list for the booking form's service picker.
export const bookableServices = [
  { slug: 'consultation', name: 'Consultation / Check-up', category: 'General' },
  ...categories.flatMap((c) =>
    c.services.map((s) => ({ slug: s.slug, name: s.name, category: c.name }))
  ),
]

export const findCategory = (slug) => categories.find((c) => c.slug === slug)

// Each service has its own page: /services/<category>/<service>
export const servicePath = (categorySlug, serviceSlug) => `/services/${categorySlug}/${serviceSlug}`

export const findService = (categorySlug, serviceSlug) =>
  findCategory(categorySlug)?.services.find((s) => s.slug === serviceSlug)
