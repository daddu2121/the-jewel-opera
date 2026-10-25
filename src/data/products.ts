export type MaterialCategory = 'Diamond' | 'Gold' | 'Silver & White Gold' | 'Bridal & Gemstones' | 'Polki & Heirloom';

export interface Product {
  id: string;
  title: string;
  materialCategory: MaterialCategory;
  subcategory: 'Necklaces' | 'Rings' | 'Earrings' | 'Bracelets & Kadas' | 'Mangalsutras' | 'Pendants';
  priceDisplay: string;
  image: string;
  metal: string;
  stone: string;
  certification: string;
  isFeatured?: boolean;
  isHero?: boolean;
  tag?: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  // --- 1. DIAMOND (/images/products/diamond/) ---
  {
    id: 'lookbook-editorial',
    title: 'Minimalist Solitaire & Chandelier Suite',
    materialCategory: 'Diamond',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/lookbook-editorial.jpg',
    metal: '18KT White Gold',
    stone: 'Round Brilliant & Oval Solitaire Diamonds',
    certification: 'GIA Certified',
    isHero: true,
    isFeatured: true,
    tag: 'Signature Lookbook',
    description: 'An editorial styling pairing our seamless tennis necklace, oval diamond solitaire ring, and waterfall cuff.'
  },
  {
    id: 'pink-heart-diamond-ring',
    title: 'Blush Rose Heart Solitaire Ring',
    materialCategory: 'Diamond',
    subcategory: 'Rings',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/pink-heart-diamond-ring.jpg',
    metal: '18KT Rose & White Gold',
    stone: 'Fancy Pink Heart-Cut Diamond with Double Halo',
    certification: 'GIA Certified',
    isFeatured: true,
    tag: 'Rare Solitaire',
    description: 'A collector-grade heart diamond ring framed in a dual-tier micropavé diamond halo.'
  },
  {
    id: 'classic-solitaire-ring',
    title: 'The Classic 6-Prong Solitaire Ring',
    materialCategory: 'Diamond',
    subcategory: 'Rings',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/classic-solitaire-ring.jpg',
    metal: '18KT Rose Gold',
    stone: 'Hearts & Arrows Round Brilliant Diamond',
    certification: 'GIA Certified Solitaire',
    isFeatured: true,
    tag: 'Proposal Classic',
    description: 'The definitive bridal solitaire set high in an 18KT rose gold comfort-fit band.'
  },
  {
    id: 'grand-emerald-cut-ring',
    title: 'The Grand Emerald-Cut Statement Ring',
    materialCategory: 'Diamond',
    subcategory: 'Rings',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/grand-emerald-cut-ring.jpg',
    metal: '18KT Rose Gold & Platinum',
    stone: 'Emerald-Cut Centerpiece with Baguette Jacket',
    certification: 'IGI Certified',
    description: 'Multi-row tiered architectural cocktail ring accented with channel-set baguette diamonds.'
  },
  {
    id: 'bezel-tennis-bracelet',
    title: 'Bezel-Set Classic Diamond Tennis Bracelet',
    materialCategory: 'Diamond',
    subcategory: 'Bracelets & Kadas',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/bezel-tennis-bracelet.jpg',
    metal: '18KT White Gold',
    stone: 'Round Brilliant Diamonds',
    certification: 'IGI Certified',
    isFeatured: true,
    description: 'Circular bezel cups housing sparkling diamonds for effortless everyday wear.'
  },
  {
    id: 'mixed-cut-tennis-bracelet',
    title: 'Mixed-Silhouette Diamond Tennis Bracelet',
    materialCategory: 'Diamond',
    subcategory: 'Bracelets & Kadas',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/mixed-cut-tennis-bracelet.jpg',
    metal: '18KT White Gold',
    stone: '4.90 Ctw Mixed Emerald & Round Diamonds',
    certification: 'GIA / IGI Certified',
    isFeatured: true,
    description: 'An alternating sequence of emerald-cut and round brilliant diamonds.'
  },
  {
    id: 'twin-heart-stud-earrings',
    title: 'Twin Heart Pavé Diamond Studs',
    materialCategory: 'Diamond',
    subcategory: 'Earrings',
    priceDisplay: 'Price on Request',
    image: '/images/products/diamond/twin-heart-stud-earrings.jpg',
    metal: '18KT Rose Gold',
    stone: 'Round Pavé Diamonds',
    certification: 'IGI Certified',
    description: 'Dual-heart diamond studs featuring an openwork frame and floating center cluster.'
  },

  // --- 2. GOLD (/images/products/gold/) ---
  {
    id: 'rose-gold-huggies',
    title: 'Pavé Diamond Rose Gold Huggies',
    materialCategory: 'Gold',
    subcategory: 'Earrings',
    priceDisplay: 'Price on Request',
    image: '/images/products/gold/rose-gold-huggies.jpg',
    metal: '14KT Rose Gold',
    stone: 'Multi-Row Micro-Pavé Diamonds',
    certification: 'Hallmarked Gold',
    isFeatured: true,
    description: 'Tapered everyday huggies layered with micro-pavé diamonds in polished rose gold.'
  },
  {
    id: 'lattice-diamond-kadas',
    title: 'Lattice Pavé Rose Gold Kada Pair',
    materialCategory: 'Gold',
    subcategory: 'Bracelets & Kadas',
    priceDisplay: 'Price on Request',
    image: '/images/products/gold/lattice-diamond-kadas.jpg',
    metal: '18KT Rose Gold',
    stone: 'Hand-Set Diamond Pavé Filigree',
    certification: 'Hallmarked & Certified',
    isFeatured: true,
    tag: 'Atelier Signature',
    description: 'Openwork lattice kadas crafted with floral trellis motifs and handset diamonds.'
  },
  {
    id: 'ruby-diamond-kada-stack',
    title: 'Imperial Ruby & Gold Kada Trio Stack',
    materialCategory: 'Gold',
    subcategory: 'Bracelets & Kadas',
    priceDisplay: 'Price on Request',
    image: '/images/products/gold/ruby-diamond-kada-stack.jpg',
    metal: '18KT Yellow Gold',
    stone: 'Step-Cut Ruby Centerpiece & Pavé Accents',
    certification: 'IGI Certified',
    description: 'A stacked bracelet trio featuring a bold geometric ruby focal piece alongside gold diamond cuffs.'
  },
  {
    id: 'geometric-rose-link',
    title: 'Geometrique Rose Gold Diamond Link',
    materialCategory: 'Gold',
    subcategory: 'Bracelets & Kadas',
    priceDisplay: 'Price on Request',
    image: '/images/products/gold/geometric-rose-link.jpg',
    metal: '18KT Rose Gold',
    stone: 'Diamond Pavé Rhombus Links',
    certification: 'Hallmarked Gold',
    description: 'Sculpted chevron-mesh links inlaid with sparkling diamond pavé lozenges.'
  },
  {
    id: 'rolex-style-fluted-bands',
    title: 'Jubilee Fluted Two-Tone Wedding Bands',
    materialCategory: 'Gold',
    subcategory: 'Rings',
    priceDisplay: 'Price on Request',
    image: '/images/products/gold/rolex-style-fluted-bands.jpg',
    metal: '14KT Two-Tone Yellow & White Gold',
    stone: 'Flush-Set Round Brilliant Diamonds',
    certification: 'Hallmarked Gold',
    description: 'Horology-inspired fluted couple bands combining satin brush and mirror-polished gold.'
  },
  {
    id: 'rose-mandala-pendant',
    title: 'Soleil Rose Gold Diamond Mandala Pendant',
    materialCategory: 'Gold',
    subcategory: 'Pendants',
    priceDisplay: 'Price on Request',
    image: '/images/products/gold/rose-mandala-pendant.jpg',
    metal: '18KT Rose Gold',
    stone: 'Pear & Round Cut Diamonds',
    certification: 'GIA / IGI Certified',
    description: 'A sacred geometry mandala medallion featuring concentric halos and pear-cut petal accents.'
  },

  // --- 3. SILVER & WHITE GOLD (/images/products/silver-whitegold/) ---
  {
    id: 'tennis-necklace-danglers',
    title: 'Pear & Oval Dangler Tennis Necklace',
    materialCategory: 'Silver & White Gold',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/silver-whitegold/tennis-necklace-danglers.jpg',
    metal: '14KT White & Rose Gold',
    stone: 'Bezel-Set Diamonds with Pear Drops',
    certification: 'GIA / IGI Certified',
    isFeatured: true,
    description: 'A modern white gold tennis necklace terminating in twin drop pendants with bezel-set stones.'
  },
  {
    id: 'art-deco-chandeliers',
    title: 'Art Deco Diamond Chandelier Earrings',
    materialCategory: 'Silver & White Gold',
    subcategory: 'Earrings',
    priceDisplay: 'Price on Request',
    image: '/images/products/silver-whitegold/art-deco-chandeliers.jpg',
    metal: 'Platinum & 18KT White Gold',
    stone: 'Lozenge & Round Brilliant Diamonds',
    certification: 'GIA Certified',
    isFeatured: true,
    tag: 'Vintage Glamour',
    description: 'Tiered architectural chandeliers inspired by the 1920s with suspended diamond fringes.'
  },
  {
    id: 'two-tone-beveled-bands',
    title: 'Beveled Dual-Tone Minimalist Wedding Band',
    materialCategory: 'Silver & White Gold',
    subcategory: 'Rings',
    priceDisplay: 'Price on Request',
    image: '/images/products/silver-whitegold/two-tone-beveled-bands.jpg',
    metal: '18KT White & Yellow Gold',
    stone: 'Tension-Set Diamond Accent',
    certification: 'Hallmarked Gold',
    description: 'Clean geometric curves merging satin-finished white gold with polished yellow gold.'
  },

  // --- 4. BRIDAL & GEMSTONES (/images/products/bridal-gemstones/) ---
  {
    id: 'ceylon-sapphire-suite',
    title: 'Royal Ceylon Sapphire & Diamond Suite',
    materialCategory: 'Bridal & Gemstones',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/bridal-gemstones/ceylon-sapphire-suite.jpg',
    metal: 'Platinum & 18KT White Gold',
    stone: 'Ceylon Royal Blue Sapphires & VVS Diamonds',
    certification: 'GIA Certified',
    isFeatured: true,
    tag: 'Haute Joaillerie',
    description: 'A royal parure featuring teardrop sapphires framed in marquise and round diamond blossoms.'
  },
  {
    id: 'aurora-ruby-necklace',
    title: 'Aurora Pigeon Blood Ruby Collar',
    materialCategory: 'Bridal & Gemstones',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/bridal-gemstones/aurora-ruby-necklace.jpg',
    metal: '18KT White Gold',
    stone: 'Pigeon Blood Rubies & Marquise Diamonds',
    certification: 'GIA Certified',
    isFeatured: true,
    description: 'An asymmetrical collar necklace where cascading pigeon-blood rubies embrace diamond vine stems.'
  },
  {
    id: 'royal-ruby-choker',
    title: 'Regal Ruby & Diamond Choker Suite',
    materialCategory: 'Bridal & Gemstones',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/bridal-gemstones/royal-ruby-choker.jpg',
    metal: '18KT Rose Gold',
    stone: 'Cushion Cut Rubies & Brilliant Diamonds',
    certification: 'GIA Certified',
    description: 'Rose gold bridal choker paired with matching chandelier drop earrings.'
  },
  {
    id: 'emerald-cascade-suite',
    title: 'Emerald Cascade Diamond Suite',
    materialCategory: 'Bridal & Gemstones',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/bridal-gemstones/emerald-cascade-suite.jpg',
    metal: '18KT White Gold',
    stone: 'Zambian Emeralds & VVS Diamonds',
    certification: 'IGI Certified',
    description: 'Multi-strand diamond garland set with vivid oval and pear-shaped emeralds.'
  },
  {
    id: 'emerald-pendant-mannequin',
    title: 'Imperial Step-Cut Emerald Diamond Choker',
    materialCategory: 'Bridal & Gemstones',
    subcategory: 'Necklaces',
    priceDisplay: 'Price on Request',
    image: '/images/products/bridal-gemstones/emerald-pendant-mannequin.jpg',
    metal: '18KT White Gold',
    stone: 'Octagonal Cut Zambian Emerald & Pear Diamonds',
    certification: 'IGI Certified',
    isFeatured: true,
    description: 'Monumental step-cut emerald pendant suspended from an articulate diamond garland chain.'
  },

  // --- 5. POLKI & HEIRLOOM (/images/products/polki-heirloom/) ---
  {
    id: 'heritage-mangalsutra',
    title: 'Nouveau Heritage Diamond Mangalsutra',
    materialCategory: 'Polki & Heirloom',
    subcategory: 'Mangalsutras',
    priceDisplay: 'Price on Request',
    image: '/images/products/polki-heirloom/heritage-mangalsutra.jpg',
    metal: '18KT Rose Gold',
    stone: 'Handset Brilliant Cut Diamonds & Black Spinel Beads',
    certification: 'IGI Certified',
    isFeatured: true,
    tag: 'Heritage Modern',
    description: 'A traditional Indian symbol reimagined: a scalloped diamond chandelier pendant suspended on double black beads.'
  },
  {
    id: 'polki-pearl-pendant',
    title: 'Imperial Uncut Polki & Baroque Pearl Pendant',
    materialCategory: 'Polki & Heirloom',
    subcategory: 'Pendants',
    priceDisplay: 'Price on Request',
    image: '/images/products/polki-heirloom/polki-pearl-pendant.jpg',
    metal: '18KT Yellow Gold & Silver Foil Setting',
    stone: 'Natural Uncut Polki Solitaire, Basra Pearls & Carved Beryl',
    certification: 'Hallmarked Authenticity',
    isFeatured: true,
    tag: 'Rare Uncut',
    description: 'Rose-cut uncut diamond flanked by natural baroque pearls and an organic pastel gemstone drop.'
  }
];

export const CATEGORIES: MaterialCategory[] = [
  'Diamond',
  'Gold',
  'Silver & White Gold',
  'Bridal & Gemstones',
  'Polki & Heirloom'
];

export const BRAND_DETAILS = {
  name: 'The Jewel Opera by Sneha Parekh',
  shortName: 'The Jewel Opera',
  founder: 'Sneha Parekh',
  founderTitle: 'Graduate Diamond Expert, GIA; 4th-generation entrepreneur',
  heritage: 'Originally founded by Darshana Parekh',
  origin: 'Nagpur, Maharashtra, India',
  phone: '+91 98230 00000',
  whatsapp: '919823000000',
  email: 'atelier@thejewelopera.com',
  instagram: '@thejewelopera',
  tagline: 'Every jewel has a story to tell. Adorn the Jewel Opera jewel & tell your story to the world.',
  colors: {
    deepTeal: '#063F52',
    vividTeal: '#0F6075',
    atelierWarmGold: '#D4AF37',
    atelierGoldLight: '#E5C158',
    softSurfaceLight: '#FDFBF7',
    white: '#FFFFFF',
    hairline: '#E5E9EB',
    goldBorder: 'rgba(212, 175, 55, 0.25)'
  }
};
