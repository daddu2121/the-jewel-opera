// ─── Luxury Fine Jewelry Data for The Jewel Opera by Sneha Parekh ────────────

export interface DiamondCut {
  id: string;
  name: string;
  subtitle: string;
  facets: number;
  symmetry: string;
  lightReturn: string;
  fireScore: string;
  scintillation: string;
  description: string;
  idealFor: string;
  image: string;
}

export type JewelryType = "ring" | "necklace" | "earring" | "band" | "cuff";
export type PreciousMaterial = "gold" | "diamond" | "silver" | "rose-gold" | "emerald";

export interface JewelryItem {
  id: string;
  name: string;
  subtitle: string;
  code: string;
  category: "solitaires" | "high-jewelry" | "emeralds" | "wedding-bands" | "ear-atelier";
  jewelryType: JewelryType;
  materials: PreciousMaterial[];
  image: string;
  gallery: string[];
  caratCenter: string;
  caratTotal: string;
  color: string;
  clarity: string;
  cutGrade: string;
  metal: string;
  metalWeight: string;
  hallmark: string;
  certification: string;
  dimensions: string;
  tablePercentage: string;
  depthPercentage: string;
  polish: string;
  symmetry: string;
  fluorescence: string;
  craftsmanship: string;
  tags: string[];
}

// ─── White Series™ Cut Collection ───
export const WHITE_SERIES_CUTS: DiamondCut[] = [
  {
    id: "octagon-nova",
    name: "OCTAGON NOVA",
    subtitle: "8-Sided Brilliant Super Ideal",
    facets: 88,
    symmetry: "Octagonal Hearts & Arrows",
    lightReturn: "99.4%",
    fireScore: "Superior Dispersion",
    scintillation: "High Frequency Sparkle",
    description:
      "Engineered with 88 mathematically calculated facets. The 8-sided geometry eliminates light leakage while creating intense edge-to-edge fire and rainbow dispersion.",
    idealFor: "Solitaire engagement rings seeking unmatched brilliance and architectural silhouette.",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85",
  },
  {
    id: "oval-nova",
    name: "OVAL NOVA",
    subtitle: "Zero Bow-Tie Elongated Brilliant",
    facets: 82,
    symmetry: "Modified Oval Hearts & Arrows",
    lightReturn: "98.9%",
    fireScore: "Maximum Elongated Fire",
    scintillation: "Zero Shadow Centre",
    description:
      "Traditional ovals suffer from the dreaded dark 'bow-tie' effect. The Oval Nova features patented facet alignment ensuring seamless light return across the entire stone.",
    idealFor: "Clients desiring the finger-elongating elegance of an oval with complete optical purity.",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
  },
  {
    id: "decagon-10ha",
    name: "DECAGON 10H&A",
    subtitle: "10-Sided Hearts & Arrows Masterpiece",
    facets: 100,
    symmetry: "Decagonal 10 Hearts & Arrows",
    lightReturn: "99.8%",
    fireScore: "Peerless Dispersion",
    scintillation: "Kaleidoscopic Fire",
    description:
      "Featuring 100 hand-polished facets. Produces 10 perfect hearts and 10 perfect arrows under specialized optical scope. Possesses the highest brilliance rating in modern gemology.",
    idealFor: "Connoisseurs seeking a true collector's gemstone with unprecedented optical fire.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85",
  },
  {
    id: "round-10ha",
    name: "ROUND 10H&A",
    subtitle: "10 Hearts & Arrows Super Ideal Round",
    facets: 81,
    symmetry: "Super Ideal 10H&A Optical Symmetry",
    lightReturn: "99.5%",
    fireScore: "Optimal White Brilliance",
    scintillation: "Dynamic Scintillation",
    description:
      "A dramatic evolution beyond standard 57-facet brilliant cuts. Incorporates 10 symmetrical arrows to deliver vibrant white light return even in low-light candlelit environments.",
    idealFor: "The definitive classic solitaire engagement ring elevated to haute joaillerie precision.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85",
  },
  {
    id: "emerald-20",
    name: "EMERALD 2.0",
    subtitle: "Hall of Mirrors Step-Brilliant Hybrid",
    facets: 74,
    symmetry: "Modified Octagonal Step Symmetry",
    lightReturn: "98.7%",
    fireScore: "Broad Flash Contrast",
    scintillation: "Architectural Mirror Play",
    description:
      "Combines the understated glamour of a clean Art Deco step cut with high-dispersion pavilion facets to eliminate the dullness typical of traditional emerald cuts.",
    idealFor: "Bold, modern architectural engagement rings with clean lines and glassy optical depth.",
    image: "https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=800&q=85",
  },
];

// ─── Atelier Jewelry Portfolio (With Type & Material Taxonomy) ───
export const JEWELRY_ITEMS: JewelryItem[] = [
  {
    id: "item-001",
    name: "The Opera Decagon Solitaire",
    subtitle: "100-Facet Decagon 10H&A Diamond Ring",
    code: "TJO-SOL-8820",
    category: "solitaires",
    jewelryType: "ring",
    materials: ["diamond", "silver"],
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85",
    ],
    caratCenter: "2.35 ct",
    caratTotal: "2.90 ct TW",
    color: "D (Colorless / Flawless)",
    clarity: "VVS1 (Exceptional Eye Clean)",
    cutGrade: "Super Ideal Decagon 10H&A",
    metal: "Platinum 950 & 18K White Gold",
    metalWeight: "5.85 grams",
    hallmark: "BIS 950 Hallmark & Atelier Seal",
    certification: "GIA Laser Inscribed & IGI Dual Dossier",
    dimensions: "8.65 x 8.65 x 5.38 mm",
    tablePercentage: "56.0%",
    depthPercentage: "62.2%",
    polish: "Triple Excellent",
    symmetry: "Triple Excellent",
    fluorescence: "None (Zero Haze)",
    craftsmanship:
      "Hand-forged by Sneha Parekh's senior master karigar in Nagpur. Features an open gallery setting engineered to maximize underside luminescence, with six claw prongs securing the collector center stone.",
    tags: ["Solitaire", "Decagon", "Engagement Ring", "Platinum 950", "GIA", "Ring", "Diamond"],
  },
  {
    id: "item-002",
    name: "Royal Zambian Cascade Suite",
    subtitle: "Minor-Oil Zambian Emerald & Diamond Choker",
    code: "TJO-HAU-1044",
    category: "emeralds",
    jewelryType: "necklace",
    materials: ["emerald", "gold", "diamond"],
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85",
    ],
    caratCenter: "6.40 ct Emerald",
    caratTotal: "14.80 ct TW",
    color: "Vivid Forest Green (Zambian)",
    clarity: "Minor Insignificant Clarity Enhancement",
    cutGrade: "Cushion & Pear Mixed Cuts",
    metal: "18K Hallmarked Yellow Gold (750)",
    metalWeight: "42.50 grams",
    hallmark: "BIS 750 Stamped & Certified",
    certification: "Gübelin & IGI Gemstone Dossier",
    dimensions: "Flexible Ergonomic Choker Setting",
    tablePercentage: "58.2%",
    depthPercentage: "63.0%",
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: "Inert",
    craftsmanship:
      "Meticulously matched over 14 months to assemble uniform tone and saturation. Each emerald link is articulated with hidden platinum joints for seamless drape across the collarbone.",
    tags: ["Emerald", "Haute Joaillerie", "Neckpiece", "18K Gold", "Heirloom", "Necklace"],
  },
  {
    id: "item-003",
    name: "The Oval Nova Cathedral Ring",
    subtitle: "Zero Bow-Tie Solitaire with Pavé Bridge",
    code: "TJO-SOL-9012",
    category: "solitaires",
    jewelryType: "ring",
    materials: ["diamond", "rose-gold", "silver"],
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85",
    ],
    caratCenter: "1.80 ct",
    caratTotal: "2.25 ct TW",
    color: "E (Colorless)",
    clarity: "VVS2",
    cutGrade: "Super Ideal Oval Nova",
    metal: "18K Rose Gold with Platinum Prongs",
    metalWeight: "4.70 grams",
    hallmark: "BIS 750 Hallmark & S. Parekh Stamp",
    certification: "GIA Certified #648190223",
    dimensions: "9.85 x 6.82 x 4.25 mm (1.44 Ratio)",
    tablePercentage: "57.0%",
    depthPercentage: "62.4%",
    polish: "Triple Excellent",
    symmetry: "Triple Excellent",
    fluorescence: "Faint",
    craftsmanship:
      "Custom cast with an ultra-thin 1.6mm knife-edge shank, micro-pavé bridge diamonds, and two-tone platinum prongs that ensure the diamond maintains pure icy-white color without reflection.",
    tags: ["Oval", "Solitaire", "Engagement Ring", "Rose Gold", "Pavé", "Ring"],
  },
  {
    id: "item-004",
    name: "Lumière Graduated Tennis Suite",
    subtitle: "VVS1 Round Brilliant River Necklace",
    code: "TJO-HAU-3301",
    category: "high-jewelry",
    jewelryType: "necklace",
    materials: ["diamond", "silver"],
    image: "https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1583292650898-7d22cd27ca6f?w=800&q=85",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85",
    ],
    caratCenter: "1.00 ct Centre Solitaire",
    caratTotal: "18.50 ct TW",
    color: "D - F (Collection White)",
    clarity: "VVS1 - VVS2",
    cutGrade: "Triple Excellent Super Ideal",
    metal: "Platinum 950 & Silver Alloy",
    metalWeight: "34.20 grams",
    hallmark: "BIS 950 Hallmark",
    certification: "Full IGI Master Certification Dossier",
    dimensions: "16-inch Graduated Curve",
    tablePercentage: "56.5%",
    depthPercentage: "61.5%",
    polish: "Triple Excellent",
    symmetry: "Triple Excellent",
    fluorescence: "None",
    craftsmanship:
      "Graduating from 0.15 ct at the nape to a magnificent 1.00 ct focal solitaire at the base. Features double safety clasp concealed beneath an emerald-cut box mechanism.",
    tags: ["High Jewelry", "Tennis Necklace", "Diamonds", "Platinum", "GIA", "Necklace"],
  },
  {
    id: "item-005",
    name: "Architectural Baguette Eternity Band",
    subtitle: "Channel-Set Step-Cut Diamond Band",
    code: "TJO-BND-4080",
    category: "wedding-bands",
    jewelryType: "band",
    materials: ["diamond", "silver"],
    image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
    ],
    caratCenter: "N/A (Continuous Eternity)",
    caratTotal: "3.20 ct TW (26 Stones)",
    color: "D - E",
    clarity: "VVS1",
    cutGrade: "Step-Cut Baguette Calibrated",
    metal: "Platinum 950",
    metalWeight: "6.10 grams",
    hallmark: "BIS 950 Hallmark",
    certification: "IGI Master Report",
    dimensions: "3.6mm Width Profile",
    tablePercentage: "64.0%",
    depthPercentage: "52.0%",
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: "None",
    craftsmanship:
      "Every single baguette diamond is hand-calibrated to within 0.02mm to achieve zero gap between adjacent stones. The mirror-polished platinum walls protect the fragile stone corners.",
    tags: ["Wedding Band", "Eternity", "Baguette", "Platinum", "Stackable", "Band"],
  },
  {
    id: "item-006",
    name: "Étoile Emerald Chandelier Drops",
    subtitle: "Articulated Colombian Emerald & Marquise Earrings",
    code: "TJO-EAR-5120",
    category: "ear-atelier",
    jewelryType: "earring",
    materials: ["emerald", "diamond", "gold"],
    image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=85",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=85",
    ],
    caratCenter: "2.10 ct Emerald Drops (Pair)",
    caratTotal: "5.80 ct TW",
    color: "Intense Neon Green & D-E Diamonds",
    clarity: "Eye Clean (Muzo Origin)",
    cutGrade: "Pear Drops & Marquise Clusters",
    metal: "18K White & Yellow Two-Tone Gold",
    metalWeight: "14.60 grams",
    hallmark: "BIS 750 Certified",
    certification: "SSEF & IGI Certification",
    dimensions: "48mm Drop Length",
    tablePercentage: "59.0%",
    depthPercentage: "62.8%",
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: "None",
    craftsmanship:
      "Crafted with hollowed micro-galleries to ensure day-to-night featherweight comfort despite dramatic visual impact. Secured with reinforced French clips.",
    tags: ["Earrings", "Chandelier", "Emerald", "Bridal", "Haute Joaillerie"],
  },
  {
    id: "item-007",
    name: "Decagon Nova Solitaire Pendant",
    subtitle: "Floating Illusion Bezel Diamond Necklace",
    code: "TJO-PEN-7105",
    category: "solitaires",
    jewelryType: "necklace",
    materials: ["diamond", "silver"],
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=85",
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=85",
    ],
    caratCenter: "1.50 ct",
    caratTotal: "1.50 ct TW",
    color: "D (Colorless)",
    clarity: "IF (Internally Flawless)",
    cutGrade: "Super Ideal Decagon 10H&A",
    metal: "Platinum 950 with 18-inch Trace Chain",
    metalWeight: "4.20 grams",
    hallmark: "BIS 950 Hallmark",
    certification: "GIA Laser Inscription Dossier",
    dimensions: "7.45 x 7.45 x 4.60 mm",
    tablePercentage: "55.8%",
    depthPercentage: "61.8%",
    polish: "Triple Excellent",
    symmetry: "Triple Excellent",
    fluorescence: "None",
    craftsmanship:
      "Mounted in a knife-edge bezel that disappears against the diamond girdle, making the 1.50 ct stone appear suspended on pure light. Includes adjustable slider ball on chain.",
    tags: ["Pendant", "Solitaire", "Decagon", "Platinum", "GIA IF", "Necklace"],
  },
  {
    id: "item-008",
    name: "Marquise & Round Pavé Wedding Band",
    subtitle: "Contoured Tiara Nesting Band",
    code: "TJO-BND-6022",
    category: "wedding-bands",
    jewelryType: "band",
    materials: ["gold", "diamond"],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85",
      "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=85",
    ],
    caratCenter: "N/A (Floral Motif Band)",
    caratTotal: "1.15 ct TW",
    color: "E - F",
    clarity: "VVS2",
    cutGrade: "Marquise & Round Mixed",
    metal: "18K Yellow Gold (750)",
    metalWeight: "3.80 grams",
    hallmark: "BIS 750 Stamped",
    certification: "IGI Verification",
    dimensions: "Gently Contoured Curve for Solitaires",
    tablePercentage: "58.0%",
    depthPercentage: "61.0%",
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: "None",
    craftsmanship:
      "Sculpted to seamlessly hug oval, decagon, and cushion solitaires without rubbing or gap. Perfect as an anniversary band or bridal tiara ring.",
    tags: ["Wedding Band", "Tiara Band", "18K Gold", "Marquise", "Stackable", "Band"],
  },
  {
    id: "item-009",
    name: "The Sovereign 22K Royal Bangle Cuff",
    subtitle: "Hand-Chased 22K Gold & Diamond Masterpiece",
    code: "TJO-CUF-8190",
    category: "high-jewelry",
    jewelryType: "cuff",
    materials: ["gold", "diamond"],
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=85",
      "https://images.unsplash.com/photo-1573408301185-9519f94815b4?w=800&q=85",
    ],
    caratCenter: "N/A (Pavé Clusters)",
    caratTotal: "2.40 ct TW",
    color: "D - E Collection",
    clarity: "VVS1",
    cutGrade: "Super Ideal Brilliant Cuts",
    metal: "22K BIS Hallmarked Yellow Gold (916)",
    metalWeight: "38.50 grams",
    hallmark: "BIS 916 Stamped & Hallmark Certified",
    certification: "IGI Dual Dossier",
    dimensions: "Hinged Ergonomic Oval Wrist Profile",
    tablePercentage: "57.0%",
    depthPercentage: "61.5%",
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: "None",
    craftsmanship:
      "Hand-chased by Nagpur's legacy gold karigars using ancient repoussé techniques, then mounted with flush-set VVS natural diamonds along the perimeter.",
    tags: ["Cuff", "Bangle", "22K Gold", "Diamond", "Heirloom"],
  },
  {
    id: "item-010",
    name: "Lumière Silver & Diamond Geometric Drops",
    subtitle: "Fine Platinum-Rhodium & Brilliant Drops",
    code: "TJO-EAR-9250",
    category: "ear-atelier",
    jewelryType: "earring",
    materials: ["silver", "diamond"],
    image: "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?w=800&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1629224316810-9d8805b95e76?w=800&q=85",
      "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=800&q=85",
    ],
    caratCenter: "0.80 ct Drops (Pair)",
    caratTotal: "2.10 ct TW",
    color: "D - E Colorless",
    clarity: "VVS2",
    cutGrade: "Super Ideal Octagonal",
    metal: "Fine 925 Sterling Silver & Platinum Rhodium Plated",
    metalWeight: "8.90 grams",
    hallmark: "925 & Atelier Silver Hallmark",
    certification: "IGI Fine Jewelry Certificate",
    dimensions: "36mm Architectural Drop",
    tablePercentage: "56.8%",
    depthPercentage: "62.0%",
    polish: "Excellent",
    symmetry: "Excellent",
    fluorescence: "None",
    craftsmanship:
      "Constructed from high-purity solid sterling silver sealed with a protective platinum-rhodium bath to permanently prevent tarnish and yield mirror-like diamond reflections.",
    tags: ["Earrings", "Silver", "Platinum", "Diamond", "Geometric"],
  },
];

export const CATEGORY_TABS = [
  { id: "all", label: "All Atelier Works" },
  { id: "solitaires", label: "Engagement Solitaires" },
  { id: "high-jewelry", label: "Haute Diamond Suites" },
  { id: "emeralds", label: "Emerald & Rare Heirlooms" },
  { id: "wedding-bands", label: "Bands & Eternity Rings" },
  { id: "ear-atelier", label: "Ear Atelier & Drops" },
];
