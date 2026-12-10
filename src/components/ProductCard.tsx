import { Check, Plus } from 'lucide-react';
import { type Product } from '../data/catalog';
import { formatINR } from '../utils/storeLogic';
import { ResilientImage } from './ResilientImage';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  justAdded?: boolean;
}

export function ProductCard({
  product,
  onAddToCart,
  onSelectProduct,
  justAdded = false,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col bg-[#FFFCF4] border border-[#342D26]/10 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#245C40]/30">
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        aria-label={`View details for ${product.name}`}
        className="block w-full aspect-[4/3] md:aspect-[16/10] bg-[#F6ECD8] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px]"
      >
        <ResilientImage
          src={product.image}
          alt={product.imageAlt}
          title={product.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 text-xs text-[#61564A]">
          <span>
            {product.categoryLabel} <span aria-hidden="true">·</span> {product.volume}
          </span>
          <span className="text-[#245C40] font-medium">{product.availability}</span>
        </div>

        <div className="mt-2.5 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-semibold text-[#342D26] leading-snug">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="text-left hover:text-[#245C40] transition-colors cursor-pointer"
            >
              {product.name}
            </button>
          </h3>
          <span className="text-base font-semibold text-[#245C40] tabular-nums shrink-0">
            {formatINR(product.price)}
          </span>
        </div>

        <p className="mt-1 text-xs font-medium text-[#8C6726]">{product.subtitle}</p>

        <p className="mt-2.5 text-sm leading-relaxed text-[#61564A] flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-5 pt-4 border-t border-[#342D26]/10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectProduct(product)}
            className="text-sm font-medium text-[#342D26] hover:text-[#245C40] underline underline-offset-4 decoration-[#342D26]/30 hover:decoration-[#245C40] transition-colors whitespace-nowrap cursor-pointer"
          >
            Ingredients & Ritual
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to bag`}
            className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-md text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#8C6726] text-[#FFF8E9]'
                : 'bg-[#245C40] text-[#FFF8E9] hover:bg-[#1B4731]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
