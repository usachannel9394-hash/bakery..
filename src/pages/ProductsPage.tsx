import { useState } from 'react';
import { Search, X } from 'lucide-react';
import { PRODUCTS, type Product, type ProductCategory } from '../data/catalog';
import { filterProducts } from '../utils/storeLogic';
import { ProductCard } from '../components/ProductCard';

interface ProductsPageProps {
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  recentlyAddedId: string | null;
}

const CATEGORY_TABS: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'hydration', label: 'Hydration' },
  { id: 'toning', label: 'Toning' },
  { id: 'cleansing', label: 'Cleansing' },
  { id: 'treatment', label: 'Anti-Acne' },
];

export function ProductsPage({
  onAddToCart,
  onSelectProduct,
  recentlyAddedId,
}: ProductsPageProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = filterProducts(PRODUCTS, activeCategory, searchQuery);

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-9 lg:py-11">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#8C6726]">
          Organic Skincare Catalog <span aria-hidden="true">·</span> Prices in INR (₹)
        </p>
        <h1 className="mt-1.5 font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#342D26]">
          Botanical Skincare Collection
        </h1>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#61564A]">
          Every NatureGlow Organics formula is crafted in small batches without synthetic fragrance,
          sulfates, or parabens. Complimentary shipping on orders above ₹499.
        </p>
      </div>

      {/* Filter bar & Search */}
      <div className="mt-7 pb-5 border-b border-[#342D26]/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter skincare products by category"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg bg-[#F6ECD8] w-fit"
        >
          {CATEGORY_TABS.map((tab) => {
            const isSelected = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#245C40] text-[#FFF8E9]'
                    : 'text-[#342D26]/80 hover:text-[#245C40]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <label htmlFor="product-search-input" className="sr-only">
            Search skincare products or ingredients
          </label>
          <Search
            className="w-4 h-4 text-[#61564A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="product-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products or herbs..."
            className="w-full pl-10 pr-9 py-2.5 min-h-[42px] rounded-md bg-[#FFFCF4] border border-[#342D26]/15 text-sm text-[#342D26] placeholder:text-[#61564A]/75"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#61564A] hover:text-[#342D26] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <p className="mt-6 text-xs text-[#61564A] tabular-nums">
        Showing {filtered.length} of {PRODUCTS.length} organic formulations
      </p>

      {filtered.length === 0 ? (
        <div className="mt-8 p-12 rounded-2xl bg-[#FFFCF4] border border-[#342D26]/10 text-center">
          <h2 className="font-display text-2xl font-medium text-[#342D26]">
            No matching products found
          </h2>
          <p className="mt-2 text-sm text-[#61564A]">
            Try clearing your search term or viewing all skincare categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setSearchQuery('');
            }}
            className="mt-5 px-5 py-2.5 min-h-[42px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onSelectProduct={onSelectProduct}
              justAdded={recentlyAddedId === product.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}
