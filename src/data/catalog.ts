export type PageId = 'home' | 'about' | 'products' | 'services' | 'gallery' | 'contact';

export type ProductCategory = 'all' | 'hydration' | 'toning' | 'cleansing' | 'treatment';

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  volume: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  availability: string;
  skinTypes: ('dry' | 'oily' | 'combination' | 'sensitive')[];
  concerns: ('dehydration' | 'dark-spots' | 'acne' | 'dullness')[];
  keyIngredients: string[];
  shortDescription: string;
  fullDescription: string;
  howToUse: string[];
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'products' | 'botanicals' | 'studio';
  categoryLabel: string;
  caption: string;
  image: string;
  imageAlt: string;
  aspect: 'wide' | 'standard';
}

export interface BotanicalIngredient {
  name: string;
  origin: string;
  benefit: string;
  usedIn: string;
}

export interface BodyOilBenefit {
  number: string;
  title: string;
  detail: string;
}

export const BUSINESS_INFO = {
  name: 'NatureGlow Organics',
  type: 'Organic Skincare & Beauty Products',
  tagline: "Nature's Touch, Your Natural Glow.",
  location: 'Jaipur, Rajasthan, India',
  address: 'MI Road, Jaipur, Rajasthan, India',
  established: 2021,
  email: 'hello@natureglow.example',
  phone: '+91 98765 43210',
  hours: 'Monday – Saturday, 10 AM – 7 PM',
  website: 'www.natureglow.example',
  freeShippingThreshold: 499,
  standardShippingFee: 49,
} as const;

export const HERO_IMAGE = '/src/assets/images/hero_botanical_skincare_1796896275740.jpg';
export const CRAFT_IMAGE = '/src/assets/images/jaipur_botanical_craft_1796896279394.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'aloe-vera-gel',
    name: 'Aloe Vera Gel',
    subtitle: 'Certified Organic Pure Facial Gel',
    price: 199,
    volume: '100 g',
    category: 'hydration',
    categoryLabel: 'Soothing Hydration',
    availability: 'In Stock',
    skinTypes: ['dry', 'oily', 'combination', 'sensitive'],
    concerns: ['dehydration', 'dullness'],
    keyIngredients: ['Cold-Pressed Aloe Vera', 'Sandalwood Hydrosol', 'Plant Glycerin'],
    shortDescription:
      'Lightweight, cooling certified organic aloe vera gel that calms redness, restores moisture, and absorbs without stickiness.',
    fullDescription:
      'Harvested from Rajasthan-grown organic aloe leaves and cold-processed in small batches in Jaipur. Designed to hydrate sun-stressed or sensitive skin, soften dry patches, and serve as a clean daily moisturizer or calming overnight mask.',
    howToUse: [
      'Cleanse your face gently and pat skin slightly damp.',
      'Apply a pearl-sized amount evenly across face and neck.',
      'Massage in upward strokes until fully absorbed, morning and evening.',
    ],
    image: '/src/assets/images/product_aloe_vera_gel_1796896272090.jpg',
    imageAlt: 'Frosted green glass jar of NatureGlow Organics Aloe Vera Gel beside a fresh cut aloe leaf on warm travertine stone',
  },
  {
    id: 'rose-water',
    name: 'Rose Water',
    subtitle: 'Pure Steam-Distilled Facial Mist',
    price: 149,
    volume: '100 ml',
    category: 'toning',
    categoryLabel: 'Botanical Toner',
    availability: 'In Stock',
    skinTypes: ['dry', 'oily', 'combination', 'sensitive'],
    concerns: ['dehydration', 'dullness'],
    keyIngredients: ['Steam-Distilled Pushkar Damask Rose', 'Natural Rose Oil Trace'],
    shortDescription:
      'Single-ingredient steam-distilled damask rose water that balances skin pH, tightens pores, and refreshes tired skin.',
    fullDescription:
      'Crafted through traditional copper-vessel steam distillation using hand-picked Rajasthan damask roses. Completely free from synthetic fragrance, alcohol, and preservatives—leaving skin visibly calm, dewy, and prepped for moisturizers or facial oils.',
    howToUse: [
      'Hold the bottle 15 cm from your face with eyes closed.',
      'Mist 3–4 sprays after cleansing or whenever skin feels dry.',
      'Press gently into skin with clean palms before layering gel or cream.',
    ],
    image: '/src/assets/images/product_rose_water_1796896277356.jpg',
    imageAlt: 'Amber glass mist bottle of NatureGlow Organics Pure Rose Water with brushed brass atomizer and pink rose petals',
  },
  {
    id: 'turmeric-face-wash',
    name: 'Turmeric Face Wash',
    subtitle: 'Herbal Cleanser for Dark Spots',
    price: 249,
    volume: '120 ml',
    category: 'cleansing',
    categoryLabel: 'Clarifying Cleanser',
    availability: 'In Stock',
    skinTypes: ['oily', 'combination', 'dry'],
    concerns: ['dark-spots', 'dullness'],
    keyIngredients: ['Wild Kasturi Turmeric', 'Sandalwood Extract', 'Aloe Vera Juice'],
    shortDescription:
      'Sulfate-free herbal cleanser formulated with wild turmeric and sandalwood to brighten uneven tone and fade dark spots naturally.',
    fullDescription:
      'A gentle daily gel cleanser that lifts excess sebum, urban dust, and sunscreen without stripping the skin barrier. Wild turmeric helps soften post-blemish marks and restore natural luminosity while sandalwood keeps the complexion calm.',
    howToUse: [
      'Wet face with lukewarm water and dispense one pump into damp palms.',
      'Massage gently in circular motions for 45 seconds, focusing on dull areas.',
      'Rinse thoroughly and follow with Rose Water toner.',
    ],
    image: '/src/assets/images/product_turmeric_face_wash_1796896278150.jpg',
    imageAlt: 'Dark forest-green matte pump bottle of NatureGlow Organics Turmeric Face Wash beside fresh sliced turmeric root',
  },
  {
    id: 'neem-face-cream',
    name: 'Neem Face Cream',
    subtitle: 'Anti-Acne Cream with Comfrey & Neem Root',
    price: 299,
    volume: '50 g',
    category: 'treatment',
    categoryLabel: 'Clarifying Treatment',
    availability: 'In Stock',
    skinTypes: ['oily', 'combination', 'sensitive'],
    concerns: ['acne', 'dark-spots'],
    keyIngredients: ['Neem Leaf & Root Extract', 'Comfrey Root', 'Pure Aloe Vera'],
    shortDescription:
      'Non-comedogenic herbal moisturizer blending neem root and comfrey to calm active breakouts and keep blemish-prone skin balanced.',
    fullDescription:
      'Formulated for Indian humidity and breakout-prone skin. Cold-infused neem root targets acne-causing buildup while comfrey supports gentle skin renewal, delivering breathable matte hydration without synthetic silicones or mineral oils.',
    howToUse: [
      'After cleansing and toning, take a small fingertip scoop of cream.',
      'Dot across forehead, cheeks, chin, and neck.',
      'Smooth evenly until absorbed; use daily morning and night.',
    ],
    image: '/src/assets/images/product_neem_face_cream_1796896281129.jpg',
    imageAlt: 'Cream ceramic skincare jar of NatureGlow Organics Neem Face Cream with brushed gold lid and fresh neem leaves',
  },
];

export const BOTANICAL_INGREDIENTS: BotanicalIngredient[] = [
  {
    name: 'Aloe Vera',
    origin: 'Organic Rajasthan Farms',
    benefit: 'Cools sun-stressed skin, locks in weightless hydration, and calms visible redness.',
    usedIn: 'Aloe Vera Gel & Turmeric Face Wash',
  },
  {
    name: 'Wild Turmeric',
    origin: 'Small-Batch Indian Harvest',
    benefit: 'Rich in natural antioxidants that gently fade dark spots and restore even radiance.',
    usedIn: 'Turmeric Face Wash',
  },
  {
    name: 'Damask Rose Water',
    origin: 'Pushkar Valley, Rajasthan',
    benefit: 'Steam-distilled floral hydrosol that balances skin pH and softens texture instantly.',
    usedIn: 'Pure Rose Water Mist',
  },
  {
    name: 'Neem & Comfrey Root',
    origin: 'Jaipur Botanical Co-ops',
    benefit: 'Purifies congested pores, calms blemishes, and strengthens the protective skin barrier.',
    usedIn: 'Neem Face Cream',
  },
  {
    name: 'Sandalwood',
    origin: 'Ethically Sourced Indian Heartwood',
    benefit: 'Naturally soothing aromatic wood extract that refines uneven tone and cools the skin.',
    usedIn: 'Aloe Vera Gel & Turmeric Face Wash',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-campaign',
    title: 'Jaipur Morning Apothecary',
    category: 'studio',
    categoryLabel: 'Jaipur Studio',
    caption: 'Small-batch botanical bottles bathed in morning sandstone light at our Jaipur atelier.',
    image: HERO_IMAGE,
    imageAlt: 'NatureGlow Organics apothecary collection displayed on sunlit Jaipur sandstone arch ledge',
    aspect: 'wide',
  },
  {
    id: 'gal-aloe',
    title: 'Cold-Processed Aloe Vera Gel',
    category: 'products',
    categoryLabel: 'Products',
    caption: 'Pure soothing gel harvested from fresh organic aloe leaves — ₹199.',
    image: '/src/assets/images/product_aloe_vera_gel_1796896272090.jpg',
    imageAlt: 'Frosted sage glass jar of Aloe Vera Gel with freshly cut aloe leaf',
    aspect: 'standard',
  },
  {
    id: 'gal-rose',
    title: 'Steam-Distilled Rose Water',
    category: 'products',
    categoryLabel: 'Products',
    caption: '100 ml pure damask rose hydrosol mist for instant toning and refreshment — ₹149.',
    image: '/src/assets/images/product_rose_water_1796896277356.jpg',
    imageAlt: 'Amber glass mist bottle of Pure Rose Water beside pink rose petals',
    aspect: 'standard',
  },
  {
    id: 'gal-turmeric',
    title: 'Herbal Turmeric Face Wash',
    category: 'products',
    categoryLabel: 'Products',
    caption: 'Gentle herbal cleanser crafted with golden turmeric root for clearer skin — ₹249.',
    image: '/src/assets/images/product_turmeric_face_wash_1796896278150.jpg',
    imageAlt: 'Matte forest-green pump bottle of Turmeric Face Wash next to sliced turmeric root',
    aspect: 'standard',
  },
  {
    id: 'gal-neem',
    title: 'Comfrey & Neem Face Cream',
    category: 'products',
    categoryLabel: 'Products',
    caption: 'Breathable anti-acne cream infused with neem leaves and comfrey root — ₹299.',
    image: '/src/assets/images/product_neem_face_cream_1796896281129.jpg',
    imageAlt: 'Ceramic jar of Neem Face Cream with fresh green neem branch',
    aspect: 'standard',
  },
  {
    id: 'gal-ingredients',
    title: 'Raw Botanical Ingredients',
    category: 'botanicals',
    categoryLabel: 'Botanical Craft',
    caption: 'Sandalwood, dried damask rose buds, raw turmeric, fresh neem leaves, and cold-pressed botanical oil.',
    image: CRAFT_IMAGE,
    imageAlt: 'Raw organic Indian botanical ingredients arranged in brass and stoneware bowls in Jaipur',
    aspect: 'wide',
  },
];

export const BODY_OIL_GUIDE: {
  summary: string;
  howToUse: string[];
  benefits: BodyOilBenefit[];
} = {
  summary:
    'Botanical body oils are concentrated, waterless blends of cold-pressed plant oils and herbs that seal moisture into damp skin without synthetic fillers.',
  howToUse: [
    'Apply immediately after a warm bath while skin is still lightly damp.',
    'Warm 4–6 drops between your palms before pressing gently over arms, legs, and shoulders.',
    'Layer after misting Rose Water or applying Aloe Vera Gel for deep, non-greasy hydration.',
  ],
  benefits: [
    { number: '01', title: 'Seals Lasting Moisture', detail: 'Locks in post-shower hydration far longer than water-heavy lotions.' },
    { number: '02', title: 'Strengthens Skin Barrier', detail: 'Plant fatty acids replenish lipids depleted by dry desert air and heat.' },
    { number: '03', title: 'Natural Luminous Finish', detail: 'Leaves skin supple with a healthy botanical sheen rather than heavy residue.' },
    { number: '04', title: 'Calms Dry & Flaky Patches', detail: 'Softens elbows, knees, and shins with gentle cold-pressed nourishment.' },
    { number: '05', title: 'Zero Synthetic Fillers', detail: 'Waterless plant formulations require no harsh emulsifiers or artificial stabilizers.' },
    { number: '06', title: 'Supports Mindful Massage', detail: 'Improves micro-circulation and relieves end-of-day tension during evening rituals.' },
  ],
};
