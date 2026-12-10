import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from '../data/catalog';
import {
  addToCart,
  addMultipleToCart,
  updateCartQuantity,
  getCartTotals,
  filterProducts,
  getRoutineRecommendation,
  validateContactForm,
  validateConsultationForm,
  validateCheckoutForm,
  formatINR,
} from './storeLogic';

test('cart calculations compute subtotals, free shipping threshold, and quantities accurately', () => {
  let cart = addToCart([], 'rose-water', 1); // ₹149
  let totals = getCartTotals(cart);
  assert.equal(totals.totalItems, 1);
  assert.equal(totals.subtotal, 149);
  assert.equal(totals.shipping, 49);
  assert.equal(totals.qualifiesForFreeShipping, false);
  assert.equal(totals.remainingForFreeShipping, 350);

  cart = addToCart(cart, 'neem-face-cream', 2); // + ₹598 => ₹747
  totals = getCartTotals(cart);
  assert.equal(totals.totalItems, 3);
  assert.equal(totals.subtotal, 747);
  assert.equal(totals.shipping, 0);
  assert.equal(totals.qualifiesForFreeShipping, true);
  assert.equal(totals.total, 747);

  cart = updateCartQuantity(cart, 'rose-water', 0);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].productId, 'neem-face-cream');
});

test('addMultipleToCart merges routine items cleanly', () => {
  const cart = addMultipleToCart([{ productId: 'rose-water', quantity: 1 }], [
    'rose-water',
    'aloe-vera-gel',
  ]);
  assert.deepEqual(cart, [
    { productId: 'rose-water', quantity: 2 },
    { productId: 'aloe-vera-gel', quantity: 1 },
  ]);
});

test('product filtering supports category and ingredient/name search', () => {
  assert.equal(filterProducts(PRODUCTS, 'all', '').length, 4);
  const cleansing = filterProducts(PRODUCTS, 'cleansing', '');
  assert.equal(cleansing.length, 1);
  assert.equal(cleansing[0].id, 'turmeric-face-wash');

  const neemMatches = filterProducts(PRODUCTS, 'all', 'comfrey');
  assert.equal(neemMatches.length, 1);
  assert.equal(neemMatches[0].id, 'neem-face-cream');
});

test('routine recommendation engine returns targeted NatureGlow catalog products', () => {
  const acneRoutine = getRoutineRecommendation('oily', 'acne');
  assert.ok(acneRoutine.products.some((p) => p.id === 'neem-face-cream'));
  assert.equal(acneRoutine.totalPrice, 249 + 149 + 299);

  const dryRoutine = getRoutineRecommendation('dry', 'dehydration');
  assert.deepEqual(
    dryRoutine.products.map((p) => p.id),
    ['rose-water', 'aloe-vera-gel']
  );
  assert.equal(dryRoutine.totalPrice, 348);
});

test('form validators reject invalid or missing inputs and accept clean data', () => {
  const badContact = validateContactForm({
    name: '',
    email: 'invalid',
    phone: '123',
    subject: '',
    message: 'hi',
  });
  assert.ok(badContact.name);
  assert.ok(badContact.email);
  assert.ok(badContact.phone);
  assert.ok(badContact.message);

  const okContact = validateContactForm({
    name: 'Ananya Sharma',
    email: 'ananya@example.com',
    phone: '+91 98765 43210',
    subject: 'Order Inquiry',
    message: 'I would like to ask about pure rose water availability in Jaipur.',
  });
  assert.deepEqual(okContact, {});

  const badConsult = validateConsultationForm({
    fullName: '',
    email: 'bad',
    phone: '',
    skinType: 'dry',
    concern: 'dehydration',
    preferredDay: '',
    preferredTime: '11:00 AM',
    notes: '',
  });
  assert.ok(badConsult.fullName);
  assert.ok(badConsult.email);
  assert.ok(badConsult.phone);
  assert.ok(badConsult.preferredDay);

  const badCheckout = validateCheckoutForm({
    customerName: 'A',
    phone: '999',
    address: '12',
    city: '',
    pincode: '3020',
  });
  assert.ok(badCheckout.customerName);
  assert.ok(badCheckout.phone);
  assert.ok(badCheckout.address);
  assert.ok(badCheckout.city);
  assert.ok(badCheckout.pincode);

  assert.equal(formatINR(299), '₹299');
});
