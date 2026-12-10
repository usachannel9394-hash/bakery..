import { ArrowRight } from 'lucide-react';
import {
  BUSINESS_INFO,
  CRAFT_IMAGE,
  HERO_IMAGE,
  PRODUCTS,
  type PageId,
  type Product,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  recentlyAddedId: string | null;
}

const PROMISE_HIGHLIGHTS = [
  { label: 'Jaipur Origin', value: `Est. ${BUSINESS_INFO.established} · Rajasthan` },
  { label: 'Formulation Standard', value: '100% Chemical-Free' },
  { label: 'Core Botanicals', value: 'Aloe · Turmeric · Rose · Neem' },
  { label: 'Pan-India Shipping', value: 'Free Delivery Above ₹499' },
];

export function HomePage({
  onNavigate,
  onAddToCart,
  onSelectProduct,
  recentlyAddedId,
}: HomePageProps) {
  return (
    <div>
      {/* Section 1: Storefront Campaign Hero */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wide text-[#8C6726]">
              Jaipur, Rajasthan <span aria-hidden="true">·</span> Est. {BUSINESS_INFO.established}
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[52px] font-semibold leading-[1.08] tracking-tight text-[#342D26]">
              {BUSINESS_INFO.tagline}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#61564A] max-w-md">
              {BUSINESS_INFO.name} crafts natural, organic, and chemical-free Indian skincare using
              time-honored botanicals—aloe vera, wild turmeric, steam-distilled rose water, neem,
              and sandalwood.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[#245C40] text-[#FFF8E9] text-sm font-medium hover:bg-[#1B4731] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Shop Collection</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#342D26] hover:text-[#245C40] underline underline-offset-4 decoration-[#D4A85F] transition-colors whitespace-nowrap cursor-pointer"
              >
                Skincare Consultation
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden bg-[#F6ECD8] border border-[#342D26]/10">
              <ResilientImage
                src={HERO_IMAGE}
                alt="NatureGlow Organics organic skincare bottles arranged on sunlit Jaipur sandstone with fresh aloe vera, rose petals, neem leaves, and turmeric root"
                title={BUSINESS_INFO.name}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column brand promise strip below hero split */}
        <dl className="mt-10 pt-8 border-t border-[#342D26]/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {PROMISE_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-[#61564A]">{item.label}</dt>
              <dd className="mt-1 font-display text-base font-medium text-[#342D26]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Section 2: Signature Collection */}
      <section className="bg-[#F6ECD8]/65 border-y border-[#342D26]/10 py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#8C6726]">Small-Batch Organic Essentials</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#342D26]">
                Signature Skincare Collection
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#245C40] hover:text-[#1B4731] whitespace-nowrap cursor-pointer"
            >
              <span>View All Products</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onSelectProduct={onSelectProduct}
                justAdded={recentlyAddedId === product.id}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Jaipur Craftsmanship & Personalized Care */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#F6ECD8] border border-[#342D26]/10">
              <ResilientImage
                src={CRAFT_IMAGE}
                alt="Raw botanical ingredients including sandalwood, rose petals, turmeric root, neem leaves, and aloe vera prepared on a Jaipur sandstone table"
                title="Jaipur Botanical Craft"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#8C6726]">Rooted in Rajasthan</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#342D26] leading-tight">
              Honest Botanical Formulations Without Synthetic Shortcuts
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#61564A]">
              Founded in Jaipur in {BUSINESS_INFO.established}, {BUSINESS_INFO.name} pairs regional
              harvest ingredients with gentle cold-processing methods. Every jar and bottle is
              formulated free from parabens, sulfates, and artificial fragrance—letting pure plants
              support long-term skin balance.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#61564A]">
              Not sure where to begin? Use our interactive routine finder or schedule a personal
              skincare consultation with our Jaipur studio specialists.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-5 py-2.5 min-h-[42px] rounded-md border border-[#245C40] text-sm font-medium text-[#245C40] hover:bg-[#245C40] hover:text-[#FFF8E9] transition-colors whitespace-nowrap cursor-pointer"
              >
                Read Our Story
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#342D26] hover:text-[#245C40] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Find Your Routine</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
