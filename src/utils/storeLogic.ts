import { BUSINESS_INFO, PRODUCTS, type Product, type ProductCategory } from '../data/catalog';

export interface CartItem {
  productId: string;
  quantity: number;
}

export type SkinType = 'dry' | 'oily' | 'combination' | 'sensitive';
export type SkinConcern = 'dehydration' | 'dark-spots' | 'acne' | 'dullness';

export interface RoutineRecommendation {
  headline: string;
  summary: string;
  products: Product[];
  ritualSteps: string[];
  totalPrice: number;
}

export interface ContactFormValues {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ConsultationFormValues {
  fullName: string;
  email: string;
  phone: string;
  skinType: SkinType;
  concern: SkinConcern;
  preferredDay: string;
  preferredTime: string;
  notes: string;
}

export interface CheckoutFormValues {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function addToCart(items: CartItem[], productId: string, qty = 1): CartItem[] {
  if (qty <= 0) return items;
  const existing = items.find((item) => item.productId === productId);
  if (existing) {
    return items.map((item) =>
      item.productId === productId ? { ...item, quantity: item.quantity + qty } : item
    );
  }
  return [...items, { productId, quantity: qty }];
}

export function addMultipleToCart(items: CartItem[], productIds: string[]): CartItem[] {
  return productIds.reduce((acc, id) => addToCart(acc, id, 1), items);
}

export function updateCartQuantity(items: CartItem[], productId: string, nextQty: number): CartItem[] {
  if (nextQty <= 0) {
    return items.filter((item) => item.productId !== productId);
  }
  return items.map((item) =>
    item.productId === productId ? { ...item, quantity: nextQty } : item
  );
}

export function getCartTotals(items: CartItem[], catalog: Product[] = PRODUCTS) {
  const catalogMap = new Map(catalog.map((p) => [p.id, p]));
  let subtotal = 0;
  let totalItems = 0;

  for (const item of items) {
    const product = catalogMap.get(item.productId);
    if (!product) continue;
    subtotal += product.price * item.quantity;
    totalItems += item.quantity;
  }

  const shipping =
    subtotal === 0
      ? 0
      : subtotal >= BUSINESS_INFO.freeShippingThreshold
        ? 0
        : BUSINESS_INFO.standardShippingFee;
  const remainingForFreeShipping = Math.max(0, BUSINESS_INFO.freeShippingThreshold - subtotal);

  return {
    totalItems,
    subtotal,
    shipping,
    total: subtotal + shipping,
    remainingForFreeShipping,
    qualifiesForFreeShipping: subtotal >= BUSINESS_INFO.freeShippingThreshold,
  };
}

export function filterProducts(
  catalog: Product[],
  category: ProductCategory,
  searchQuery: string
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return catalog.filter((product) => {
    const matchesCategory = category === 'all' || product.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      product.name,
      product.subtitle,
      product.categoryLabel,
      product.shortDescription,
      ...product.keyIngredients,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}

export function getRoutineRecommendation(
  skinType: SkinType,
  concern: SkinConcern,
  catalog: Product[] = PRODUCTS
): RoutineRecommendation {
  const byId = new Map(catalog.map((p) => [p.id, p]));
  const pick = (ids: string[]) => ids.map((id) => byId.get(id)).filter((p): p is Product => Boolean(p));

  if (concern === 'acne') {
    const products = pick(['turmeric-face-wash', 'rose-water', 'neem-face-cream']);
    return {
      headline: 'Clarifying Neem & Herbal Balance Ritual',
      summary: `Tailored for ${skinType} skin prone to blemishes. Gently purifies pores with wild turmeric, calms with pure rose hydrosol, and targets breakouts with neem & comfrey root.`,
      products,
      ritualSteps: [
        'Cleanse morning and evening with Turmeric Face Wash to lift excess oil gently.',
        'Mist Pure Rose Water to soothe redness and rebalance skin pH.',
        'Finish with a breathable layer of Neem Face Cream to calm blemishes.',
      ],
      totalPrice: products.reduce((sum, p) => sum + p.price, 0),
    };
  }

  if (concern === 'dark-spots') {
    const products = pick(['turmeric-face-wash', 'rose-water', 'aloe-vera-gel']);
    return {
      headline: 'Turmeric Radiance & Even-Tone Ritual',
      summary: `Formulated for ${skinType} skin looking to fade uneven tone and dark spots while preserving a calm, hydrated barrier.`,
      products,
      ritualSteps: [
        'Wash daily with Turmeric Face Wash to gently brighten dull patches and spots.',
        'Prep skin with Pure Rose Water mist to enhance botanical absorption.',
        'Seal with cooling Aloe Vera Gel to keep skin calm, smooth, and supple.',
      ],
      totalPrice: products.reduce((sum, p) => sum + p.price, 0),
    };
  }

  if (concern === 'dehydration') {
    const products = pick(['rose-water', 'aloe-vera-gel']);
    return {
      headline: 'Deep Botanical Dew & Soothing Ritual',
      summary: `Designed for ${skinType} skin experiencing tightness or dryness. Layers floral hydrosol moisture beneath pure cold-processed aloe vera gel.`,
      products,
      ritualSteps: [
        'Mist Pure Rose Water generously across clean skin to dampen the surface.',
        'Press Certified Organic Aloe Vera Gel over damp skin to lock in cooling hydration.',
        'Re-mist Rose Water midday whenever your skin needs a refreshing lift.',
      ],
      totalPrice: products.reduce((sum, p) => sum + p.price, 0),
    };
  }

  const products = pick(['turmeric-face-wash', 'rose-water', 'aloe-vera-gel']);
  return {
    headline: 'Daily Jaipur Natural Glow Ritual',
    summary: `Balanced everyday organic care for ${skinType} skin to revive dullness and restore fresh, healthy luminosity without harsh chemicals.`,
    products,
    ritualSteps: [
      'Cleanse gently with Turmeric Face Wash to sweep away urban dullness.',
      'Tone and refresh with steam-distilled Pure Rose Water.',
      'Hydrate with lightweight Aloe Vera Gel for an effortless daytime glow.',
    ],
    totalPrice: products.reduce((sum, p) => sum + p.price, 0),
  };
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_PATTERN = /^\d{10,13}$/;

export function validateContactForm(values: ContactFormValues): Partial<Record<keyof ContactFormValues, string>> {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = values.phone.replace(/[\s+\-()]/g, '');
  if (values.phone.trim() && !PHONE_DIGITS_PATTERN.test(phoneDigits)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a message of at least 10 characters.';
  }
  return errors;
}

export function validateConsultationForm(
  values: ConsultationFormValues
): Partial<Record<keyof ConsultationFormValues, string>> {
  const errors: Partial<Record<keyof ConsultationFormValues, string>> = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your name.';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = values.phone.replace(/[\s+\-()]/g, '');
  if (!PHONE_DIGITS_PATTERN.test(phoneDigits)) {
    errors.phone = 'Please enter a valid phone number for your consultation.';
  }
  if (!values.preferredDay.trim()) {
    errors.preferredDay = 'Please choose a preferred day (Monday – Saturday).';
  }
  return errors;
}

export function validateCheckoutForm(
  values: CheckoutFormValues
): Partial<Record<keyof CheckoutFormValues, string>> {
  const errors: Partial<Record<keyof CheckoutFormValues, string>> = {};
  if (!values.customerName.trim() || values.customerName.trim().length < 2) {
    errors.customerName = 'Please enter the recipient name.';
  }
  const phoneDigits = values.phone.replace(/[\s+\-()]/g, '');
  if (!PHONE_DIGITS_PATTERN.test(phoneDigits)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }
  if (!values.address.trim() || values.address.trim().length < 6) {
    errors.address = 'Please enter your street address.';
  }
  if (!values.city.trim()) {
    errors.city = 'Please enter your city.';
  }
  if (!/^\d{6}$/.test(values.pincode.trim())) {
    errors.pincode = 'Please enter a valid 6-digit PIN code.';
  }
  return errors;
}
