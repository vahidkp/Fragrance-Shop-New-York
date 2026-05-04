export interface Product {
  id: string
  slug: string
  title: string
  category:
    | 'florals'
    | 'earthy'
    | 'food-fruit'
    | 'greens-citrus'
    | 'musks'
    | 'special'
    | 'essential-oils'
  categoryLabel: string
  price: number
  image: string
  topNotes: string[]
  midNotes: string[]
  baseNotes: string[]
  intensity: number
  isNew?: boolean
  isBestSeller?: boolean
  description: string
  occasions: string[]
}

export const PRODUCTS: Product[] = [
  {
    id: 'p-001',
    slug: 'lavande-noir',
    title: 'Lavande Noir',
    category: 'florals',
    categoryLabel: 'Florals',
    price: 78,
    image: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=800&q=80&auto=format',
    topNotes: ['Bergamot', 'Pink Pepper'],
    midNotes: ['French Lavender', 'Damask Rose'],
    baseNotes: ['Cashmere Wood', 'Vanilla Bourbon'],
    intensity: 4,
    isBestSeller: true,
    description:
      'A modern reinterpretation of lavender — softened with rose absolute and grounded by warm cashmere wood. Our most-requested house blend.',
    occasions: ['Evening', 'Date Night'],
  },
  {
    id: 'p-002',
    slug: 'cedre-blanc',
    title: 'Cèdre Blanc',
    category: 'earthy',
    categoryLabel: 'Earthy',
    price: 84,
    image: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?w=800&q=80&auto=format',
    topNotes: ['Cardamom', 'Black Tea'],
    midNotes: ['White Cedar', 'Iris Root'],
    baseNotes: ['Sandalwood', 'Vetiver'],
    intensity: 3,
    description:
      'A meditative, dry-wood composition built around Atlas cedar and powdered iris. Quiet, contemplative, beautifully unisex.',
    occasions: ['Office', 'Daily Wear'],
  },
  {
    id: 'p-003',
    slug: 'peche-velour',
    title: 'Pêche Velour',
    category: 'food-fruit',
    categoryLabel: 'Food & Fruit',
    price: 72,
    image: 'https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=800&q=80&auto=format',
    topNotes: ['White Peach', 'Mandarin'],
    midNotes: ['Jasmine Sambac', 'Apricot Nectar'],
    baseNotes: ['Tonka', 'Soft Musk'],
    intensity: 3,
    isNew: true,
    description: 'Warm peach skin and soft jasmine wrapped in tonka bean. Sweet, sun-kissed, addictive.',
    occasions: ['Spring', 'Brunch'],
  },
  {
    id: 'p-004',
    slug: 'bergamote-vert',
    title: 'Bergamote Vert',
    category: 'greens-citrus',
    categoryLabel: 'Citrus & Green',
    price: 68,
    image: 'https://images.unsplash.com/photo-1615634376658-c80abf877da6?w=800&q=80&auto=format',
    topNotes: ['Calabrian Bergamot', 'Yuzu', 'Petitgrain'],
    midNotes: ['Green Tea', 'Neroli'],
    baseNotes: ['White Musk', 'Cedar'],
    intensity: 2,
    description: 'A luminous citrus over a green tea heart. Bright, clean, instantly summery.',
    occasions: ['Summer', 'Office'],
  },
  {
    id: 'p-005',
    slug: 'musc-blanc',
    title: 'Musc Blanc',
    category: 'musks',
    categoryLabel: 'Musks',
    price: 88,
    image: 'https://images.unsplash.com/photo-1610461888750-10bfc601b874?w=800&q=80&auto=format',
    topNotes: ['Aldehydes'],
    midNotes: ['Iris', 'Cotton Flower'],
    baseNotes: ['White Musk', 'Skin Accord', 'Ambrette'],
    intensity: 4,
    isBestSeller: true,
    description: 'A radiant skin scent — clean, intimate, your-skin-but-better. The signature of regulars at our counter.',
    occasions: ['Daily Wear', 'Layering'],
  },
  {
    id: 'p-006',
    slug: 'rose-de-mai',
    title: 'Rose de Mai',
    category: 'florals',
    categoryLabel: 'Florals',
    price: 92,
    image: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=800&q=80&auto=format',
    topNotes: ['Lychee', 'Pink Pepper'],
    midNotes: ['May Rose Absolute', 'Peony'],
    baseNotes: ['Patchouli', 'Velvet Musk'],
    intensity: 4,
    description: 'May rose harvested at dawn in Grasse — full, dewy, unapologetically romantic.',
    occasions: ['Wedding', 'Evening'],
  },
  {
    id: 'p-007',
    slug: 'oud-violette',
    title: 'Oud & Violette',
    category: 'special',
    categoryLabel: 'Special Edition',
    price: 145,
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&q=80&auto=format',
    topNotes: ['Saffron', 'Cinnamon Bark'],
    midNotes: ['Bulgarian Rose', 'Violet Leaf'],
    baseNotes: ['Cambodian Oud', 'Amber'],
    intensity: 5,
    isNew: true,
    description: 'A limited 92-bottle release. Aged oud meets candied violet — opulent and rare.',
    occasions: ['Evening', 'Special Occasion'],
  },
  {
    id: 'p-008',
    slug: 'orange-blossom',
    title: 'Orange Blossom Honey',
    category: 'florals',
    categoryLabel: 'Florals',
    price: 76,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&q=80&auto=format',
    topNotes: ['Orange Blossom', 'Bitter Orange'],
    midNotes: ['Honeyed Jasmine', 'Tuberose'],
    baseNotes: ['Beeswax', 'Soft Amber'],
    intensity: 3,
    description: 'Sun-warmed neroli sweetened with raw honey — luminous and gently honeyed.',
    occasions: ['Spring', 'Day Wear'],
  },
  {
    id: 'p-009',
    slug: 'fig-vetiver',
    title: 'Fig & Vetiver',
    category: 'earthy',
    categoryLabel: 'Earthy',
    price: 80,
    image: 'https://images.unsplash.com/photo-1592919505780-303950717480?w=800&q=80&auto=format',
    topNotes: ['Green Fig Leaf', 'Lemon Zest'],
    midNotes: ['Ripe Fig', 'Coconut Milk'],
    baseNotes: ['Haitian Vetiver', 'Driftwood'],
    intensity: 3,
    description: 'Mediterranean fig orchard at noon — sweet, milky, with an earthy vetiver shadow.',
    occasions: ['Summer', 'Travel'],
  },
  {
    id: 'p-010',
    slug: 'citron-noir',
    title: 'Citron Noir',
    category: 'greens-citrus',
    categoryLabel: 'Citrus & Green',
    price: 70,
    image: 'https://images.unsplash.com/photo-1518911710364-17ec553bde5d?w=800&q=80&auto=format',
    topNotes: ['Black Lime', 'Sicilian Lemon'],
    midNotes: ['Basil', 'Mint Verbena'],
    baseNotes: ['Cedar', 'Black Pepper'],
    intensity: 3,
    description: 'A sharp Sicilian lemon over crushed basil and black pepper. Crisp, herbaceous, alive.',
    occasions: ['Daily Wear', 'Sport'],
  },
  {
    id: 'p-011',
    slug: 'vanille-bourbon',
    title: 'Vanille Bourbon',
    category: 'musks',
    categoryLabel: 'Musks',
    price: 82,
    image: 'https://images.unsplash.com/photo-1617897903246-719242758050?w=800&q=80&auto=format',
    topNotes: ['Pink Pepper', 'Rum Accord'],
    midNotes: ['Bourbon Vanilla', 'Tonka Bean'],
    baseNotes: ['Sandalwood', 'Cashmeran'],
    intensity: 4,
    isBestSeller: true,
    description: 'Madagascar vanilla layered with aged rum and sandalwood — deeply warm, gourmand without being sweet.',
    occasions: ['Winter', 'Evening'],
  },
  {
    id: 'p-012',
    slug: 'lavender-essential',
    title: 'French Lavender Oil',
    category: 'essential-oils',
    categoryLabel: 'Essential Oils',
    price: 38,
    image: 'https://images.unsplash.com/photo-1611073615452-4889cd1f29f0?w=800&q=80&auto=format',
    topNotes: ['Lavender'],
    midNotes: [],
    baseNotes: [],
    intensity: 5,
    description: '100% pure French lavender essential oil. Steam distilled in Provence. 15ml dropper bottle.',
    occasions: ['Aromatherapy', 'Layering'],
  },
]

export const SCENT_FAMILIES = [
  {
    name: 'Florals',
    slug: 'florals',
    body: 'Rose, jasmine, peony, lily — soft, romantic, timeless.',
    accent: 'Damask Rose',
  },
  {
    name: 'Earthy',
    slug: 'earthy',
    body: 'Cedar, vetiver, patchouli — grounding and warm.',
    accent: 'Atlas Cedar',
  },
  {
    name: 'Citrus & Green',
    slug: 'greens-citrus',
    body: 'Bergamot, lemon, neroli — fresh, bright, alive.',
    accent: 'Calabrian Bergamot',
  },
  {
    name: 'Musks',
    slug: 'musks',
    body: 'Skin-close, soft, sensual — the perfect base.',
    accent: 'White Musk',
  },
  {
    name: 'Food & Fruit',
    slug: 'food-fruit',
    body: 'Vanilla, peach, fig — warm, gourmand, addictive.',
    accent: 'Bourbon Vanilla',
  },
] as const

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'I came in for a date night fragrance and walked out three hours later with a bottle that smells like me. Genuinely unforgettable experience.',
    name: 'Maya R.',
    location: 'Brooklyn, NY',
    source: 'Google Reviews',
    score: 5,
  },
  {
    id: 't2',
    quote:
      'Booked the duo session for our anniversary. We each made a perfume for the other — by far the most thoughtful gift I have ever received.',
    name: 'Daniel & Priya',
    location: 'Manhattan',
    source: 'Yelp',
    score: 5,
  },
  {
    id: 't3',
    quote:
      'The team is staggeringly knowledgeable. I told them three notes I loved and they built something more beautiful than anything off the shelf.',
    name: 'Caroline L.',
    location: 'Visiting from London',
    source: 'TripAdvisor',
    score: 5,
  },
]
