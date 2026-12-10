import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { BUSINESS_INFO, PRODUCTS } from '../data/catalog';
import {
  formatINR,
  getCartTotals,
  validateCheckoutForm,
  type CartItem,
  type CheckoutFormValues,
} from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, nextQty: number) => void;
  onClearCart: () => void;
  onBrowseProducts: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  customerName: string;
  total: number;
  itemCount: number;
  city: string;
}

const INITIAL_CHECKOUT: CheckoutFormValues = {
  customerName: '',
  phone: '',
  address: '',
  city: 'Jaipur',
  pincode: '',
};

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onClearCart,
  onBrowseProducts,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [form, setForm] = useState<CheckoutFormValues>(INITIAL_CHECKOUT);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormValues, string>>>({});
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (items.length === 0 && step === 'checkout') {
      setStep('bag');
    }
  }, [items.length, step]);

  if (!isOpen) return null;

  const totals = getCartTotals(items);
  const catalogById = new Map(PRODUCTS.map((p) => [p.id, p]));

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm(form);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const orderNumber = `NG-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber,
      customerName: form.customerName.trim(),
      total: totals.total,
      itemCount: totals.totalItems,
      city: form.city.trim(),
    });
    setErrors({});
    setForm(INITIAL_CHECKOUT);
    onClearCart();
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmation(null);
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#342D26]/50 backdrop-blur-[2px]"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#FFF8E9] border-l border-[#342D26]/15 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#342D26]/10 flex items-center justify-between">
          <div>
            <h2 id="cart-drawer-title" className="font-display text-xl font-semibold text-[#342D26]">
              {step === 'bag'
                ? 'Your Shopping Bag'
                : step === 'checkout'
                  ? 'Delivery & Cash on Delivery'
                  : 'Order Confirmed'}
            </h2>
            {step === 'bag' && (
              <p className="text-xs text-[#61564A] tabular-nums mt-0.5">
                {totals.totalItems} {totals.totalItems === 1 ? 'item' : 'items'} · Free delivery
                above {formatINR(BUSINESS_INFO.freeShippingThreshold)}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[#342D26] hover:bg-[#F6ECD8] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmation ? (
            <div className="py-8 text-center">
              <CheckCircle2
                className="w-12 h-12 text-[#245C40] mx-auto stroke-[1.5]"
                aria-hidden="true"
              />
              <p className="mt-4 text-xs font-medium text-[#8C6726] tabular-nums">
                Order #{confirmation.orderNumber} Confirmed
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#342D26]">
                Thank you, {confirmation.customerName}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#61564A]">
                Your sample NatureGlow Organics order of {confirmation.itemCount}{' '}
                {confirmation.itemCount === 1 ? 'item' : 'items'} ({formatINR(confirmation.total)} —
                Cash on Delivery) is confirmed for dispatch to {confirmation.city}.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 inline-flex items-center justify-center px-6 py-2.5 min-h-[42px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-12 text-center">
              <ShoppingBag
                className="w-10 h-10 text-[#61564A]/50 mx-auto stroke-[1.5]"
                aria-hidden="true"
              />
              <h3 className="mt-4 font-display text-xl font-medium text-[#342D26]">
                Your bag is empty
              </h3>
              <p className="mt-2 text-sm text-[#61564A]">
                Explore our small-batch organic skincare crafted in Jaipur.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseProducts();
                }}
                className="mt-6 inline-flex items-center justify-center px-5 py-2.5 min-h-[42px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : step === 'bag' ? (
            <div className="space-y-5">
              {/* Free shipping indicator */}
              <div className="p-3.5 rounded-lg bg-[#F6ECD8] text-xs text-[#342D26]">
                {totals.qualifiesForFreeShipping ? (
                  <span className="font-medium text-[#245C40]">
                    You have unlocked complimentary shipping across India.
                  </span>
                ) : (
                  <span className="tabular-nums">
                    Add {formatINR(totals.remainingForFreeShipping)} more for complimentary
                    shipping.
                  </span>
                )}
              </div>

              <ul className="divide-y divide-[#342D26]/10">
                {items.map((item) => {
                  const product = catalogById.get(item.productId);
                  if (!product) return null;
                  return (
                    <li key={item.productId} className="py-4 flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F6ECD8] shrink-0">
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          title={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="font-display text-base font-semibold text-[#342D26]">
                              {product.name}
                            </h3>
                            <p className="text-xs text-[#61564A]">
                              {product.volume} · {formatINR(product.price)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(product.id, 0)}
                            aria-label={`Remove ${product.name} from bag`}
                            className="p-1.5 text-[#61564A] hover:text-[#342D26] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#342D26]/20 rounded-md bg-[#FFFCF4]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, item.quantity - 1)}
                              aria-label={`Decrease quantity of ${product.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#342D26] hover:bg-[#F6ECD8] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, item.quantity + 1)}
                              aria-label={`Increase quantity of ${product.name}`}
                              className="w-8 h-8 inline-flex items-center justify-center text-[#342D26] hover:bg-[#F6ECD8] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#245C40] tabular-nums">
                            {formatINR(product.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <form id="cod-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4" noValidate>
              <p className="text-xs leading-relaxed text-[#61564A] bg-[#F6ECD8] p-3.5 rounded-lg">
                Cash on Delivery (COD) is available across Jaipur and India. No online payment is
                required for this sample storefront checkout.
              </p>

              <div>
                <label htmlFor="checkout-name" className="block text-sm font-medium text-[#342D26]">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFFCF4] border border-[#342D26]/20 text-sm text-[#342D26]"
                  placeholder="Priya Mehta"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-red-700">{errors.customerName}</p>
                )}
              </div>

              <div>
                <label htmlFor="checkout-phone" className="block text-sm font-medium text-[#342D26]">
                  Phone Number
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFFCF4] border border-[#342D26]/20 text-sm text-[#342D26] tabular-nums"
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="checkout-address" className="block text-sm font-medium text-[#342D26]">
                  Delivery Address
                </label>
                <textarea
                  id="checkout-address"
                  rows={2}
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFFCF4] border border-[#342D26]/20 text-sm text-[#342D26]"
                  placeholder="House / Street / Landmark"
                />
                {errors.address && <p className="mt-1 text-xs text-red-700">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="checkout-city" className="block text-sm font-medium text-[#342D26]">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFFCF4] border border-[#342D26]/20 text-sm text-[#342D26]"
                  />
                  {errors.city && <p className="mt-1 text-xs text-red-700">{errors.city}</p>}
                </div>
                <div>
                  <label htmlFor="checkout-pincode" className="block text-sm font-medium text-[#342D26]">
                    PIN Code
                  </label>
                  <input
                    id="checkout-pincode"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={form.pincode}
                    onChange={(e) => setForm({ ...form, pincode: e.target.value })}
                    className="mt-1.5 w-full px-3.5 py-2.5 rounded-md bg-[#FFFCF4] border border-[#342D26]/20 text-sm text-[#342D26] tabular-nums"
                    placeholder="302001"
                  />
                  {errors.pincode && <p className="mt-1 text-xs text-red-700">{errors.pincode}</p>}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer totals & CTA */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#342D26]/10 bg-[#FFFCF4]">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-[#61564A]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums">{formatINR(totals.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-[#61564A]">
                <dt>Shipping</dt>
                <dd className="tabular-nums">
                  {totals.shipping === 0 ? 'Free' : formatINR(totals.shipping)}
                </dd>
              </div>
              <div className="pt-2 border-t border-[#342D26]/10 flex justify-between font-semibold text-base text-[#342D26]">
                <dt>Total (Cash on Delivery)</dt>
                <dd className="tabular-nums text-[#245C40]">{formatINR(totals.total)}</dd>
              </div>
            </dl>

            <div className="mt-4 flex gap-3">
              {step === 'checkout' && (
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-4 py-2.5 min-h-[42px] rounded-md border border-[#342D26]/20 text-sm font-medium text-[#342D26] hover:bg-[#F6ECD8] transition-colors cursor-pointer"
                >
                  Back
                </button>
              )}
              {step === 'bag' ? (
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="flex-1 py-2.5 px-5 min-h-[42px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              ) : (
                <button
                  type="submit"
                  form="cod-checkout-form"
                  className="flex-1 py-2.5 px-5 min-h-[42px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
                >
                  Place COD Order — {formatINR(totals.total)}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
