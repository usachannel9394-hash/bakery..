import { ArrowRight } from 'lucide-react';
import {
  BOTANICAL_INGREDIENTS,
  BUSINESS_INFO,
  CRAFT_IMAGE,
  type PageId,
} from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const COMMITMENTS = [
  {
    index: '01.',
    title: 'Pure Botanical Extracts',
    description:
      'Every formula leads with traceable whole-plant ingredients—fresh aloe leaf gel, steam-distilled Pushkar rose water, wild turmeric, neem root, and ethically sourced sandalwood.',
  },
  {
    index: '02.',
    title: 'Strictly Chemical-Free Care',
    description:
      'We formulate without parabens, harsh sulfates, synthetic dyes, or mineral oils so daily skincare respects your natural skin barrier across every Indian season.',
  },
  {
    index: '03.',
    title: 'Small-Batch Jaipur Craft',
    description:
      'Crafted in limited batches in Jaipur, Rajasthan since 2021 to preserve botanical freshness, natural aroma, and active plant potency from studio to vanity.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      {/* Header & Story Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#8C6726]">
            About {BUSINESS_INFO.name} <span aria-hidden="true">·</span> Est.{' '}
            {BUSINESS_INFO.established}
          </p>
          <h1 className="mt-2.5 font-display text-3xl sm:text-5xl font-semibold text-[#342D26] leading-[1.1]">
            Pure Indian Botanicals, Crafted Mindfully in Jaipur
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#61564A]">
            {BUSINESS_INFO.name} is an Indian skincare brand founded in Jaipur, Rajasthan in{' '}
            {BUSINESS_INFO.established} with a clear belief: healthy, radiant skin does not require
            harsh chemicals. Our formulations bring together natural, organic beauty ingredients
            cherished across generations—aloe vera, turmeric, rose water, neem, and sandalwood.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#61564A]">
            Operating from our studio on MI Road in Jaipur, we create approachable, everyday
            essentials priced honestly so families across India can build calm, chemical-free
            skincare habits that truly last.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="w-full h-full min-h-[300px] lg:min-h-[420px] rounded-2xl overflow-hidden bg-[#F6ECD8] border border-[#342D26]/10">
            <ResilientImage
              src={CRAFT_IMAGE}
              alt="Organic Indian skincare ingredients prepared in brass and stone bowls in Jaipur"
              title="NatureGlow Organics Botanical Craft"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Mission & Pillars */}
      <section className="mt-16 pt-14 border-t border-[#342D26]/10">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#8C6726]">Our Mission</p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#342D26]">
            Making Authentic, Chemical-Free Skincare Part of Every Daily Ritual
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {COMMITMENTS.map((item) => (
            <div
              key={item.title}
              className="p-6 sm:p-7 rounded-xl bg-[#FFFCF4] border border-[#342D26]/10"
            >
              <p className="font-display text-sm font-medium text-[#8C6726] tabular-nums">
                {item.index}
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#342D26]">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#61564A]">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Ingredients Index */}
      <section className="mt-16 pt-14 border-t border-[#342D26]/10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#8C6726]">Ingredient Transparency</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#342D26]">
              Five Signature Botanicals
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#245C40] hover:text-[#1B4731] whitespace-nowrap cursor-pointer"
          >
            <span>Explore Products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 divide-y divide-[#342D26]/10 border-y border-[#342D26]/10">
          {BOTANICAL_INGREDIENTS.map((ingredient) => (
            <div
              key={ingredient.name}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline"
            >
              <div className="md:col-span-3">
                <h3 className="font-display text-lg font-semibold text-[#342D26]">
                  {ingredient.name}
                </h3>
                <p className="text-xs text-[#8C6726] mt-0.5">{ingredient.origin}</p>
              </div>
              <p className="md:col-span-6 text-sm leading-relaxed text-[#61564A]">
                {ingredient.benefit}
              </p>
              <p className="md:col-span-3 md:text-right text-xs font-medium text-[#245C40]">
                {ingredient.usedIn}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
