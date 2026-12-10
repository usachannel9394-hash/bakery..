import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { type Product } from '../data/catalog';
import { formatINR } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#342D26]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FFF8E9] border border-[#342D26]/15 rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF8E9]/90 border border-[#342D26]/15 text-[#342D26] hover:bg-[#F6ECD8] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="bg-[#F6ECD8] aspect-[4/3] md:aspect-auto md:min-h-[440px]">
            <ResilientImage
              src={product.image}
              alt={product.imageAlt}
              title={product.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs text-[#61564A]">
                {product.categoryLabel} <span aria-hidden="true">·</span> {product.volume}{' '}
                <span aria-hidden="true">·</span>{' '}
                <span className="text-[#245C40] font-medium">{product.availability}</span>
              </p>

              <h2
                id="pdp-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#342D26]"
              >
                {product.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-[#8C6726]">{product.subtitle}</p>

              <p className="mt-3 text-xl font-semibold text-[#245C40] tabular-nums">
                {formatINR(product.price)}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-[#61564A]">
                {product.fullDescription}
              </p>

              <div className="mt-5 pt-4 border-t border-[#342D26]/10">
                <h3 className="text-sm font-semibold text-[#342D26]">Key Botanicals</h3>
                <p className="mt-1.5 text-sm text-[#61564A]">
                  {product.keyIngredients.join(' · ')}
                </p>
              </div>

              <div className="mt-4 pt-4 border-t border-[#342D26]/10">
                <h3 className="text-sm font-semibold text-[#342D26]">How to Use</h3>
                <ol className="mt-2 space-y-1.5 text-sm text-[#61564A] list-decimal list-inside">
                  {product.howToUse.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Contiguous Purchase Module */}
            <div className="mt-6 pt-5 border-t border-[#342D26]/15 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center border border-[#342D26]/20 rounded-md bg-[#FFFCF4]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#342D26] hover:bg-[#F6ECD8] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span
                  aria-live="polite"
                  className="w-10 text-center text-sm font-semibold tabular-nums text-[#342D26]"
                >
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#342D26] hover:bg-[#F6ECD8] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">
                  Add to Bag — {formatINR(product.price * quantity)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
