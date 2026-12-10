import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/catalog';
import { ResilientImage } from '../components/ResilientImage';

type GalleryFilter = 'all' | GalleryItem['category'];

const GALLERY_FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All Imagery' },
  { id: 'products', label: 'Products' },
  { id: 'botanicals', label: 'Botanical Craft' },
  { id: 'studio', label: 'Jaipur Studio' },
];

export function GalleryPage() {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((idx) => (idx === null ? null : (idx + 1) % visibleItems.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((idx) =>
          idx === null ? null : (idx - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, visibleItems.length]);

  const activeItem = selectedIndex !== null ? visibleItems[selectedIndex] : null;

  return (
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-12 lg:py-16">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#8C6726]">Visual Archive</p>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl font-semibold text-[#342D26]">
            Product & Botanical Gallery
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#61564A]">
            A closer look at our small-batch organic formulations, apothecary glassware, and raw
            Rajasthan botanicals. Click any photograph to inspect full screen.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter gallery images"
          className="flex flex-wrap sm:flex-nowrap items-center gap-1.5 p-1 rounded-lg bg-[#F6ECD8] w-fit shrink-0"
        >
          {GALLERY_FILTERS.map((tab) => {
            const selected = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setFilter(tab.id);
                  setSelectedIndex(null);
                }}
                className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[#245C40] text-[#FFF8E9]'
                    : 'text-[#342D26]/80 hover:text-[#245C40]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className={`group flex flex-col bg-[#FFFCF4] border border-[#342D26]/10 rounded-xl overflow-hidden ${
              item.aspect === 'wide' && filter === 'all' ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Open full view of ${item.title}`}
              className={`block w-full overflow-hidden bg-[#F6ECD8] cursor-pointer ${
                item.aspect === 'wide' && filter === 'all'
                  ? 'aspect-[16/9]'
                  : 'aspect-[4/3]'
              }`}
            >
              <ResilientImage
                src={item.image}
                alt={item.imageAlt}
                title={item.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="p-5">
              <p className="text-xs text-[#8C6726]">{item.categoryLabel}</p>
              <h2 className="mt-1 font-display text-lg font-semibold text-[#342D26]">
                {item.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#61564A]">{item.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#342D26]/85 backdrop-blur-xs"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#FFF8E9] rounded-2xl overflow-hidden border border-[#FFF8E9]/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FFF8E9]/90 text-[#342D26] hover:bg-[#FFF8E9] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-[#F6ECD8] max-h-[68vh] overflow-hidden flex items-center justify-center">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                title={activeItem.title}
                loading="eager"
                className="w-full h-full max-h-[68vh] object-cover"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#8C6726]">
                  {activeItem.categoryLabel} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">
                    {selectedIndex + 1} / {visibleItems.length}
                  </span>
                </p>
                <h3 className="mt-1 font-display text-xl font-semibold text-[#342D26]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#61564A]">{activeItem.caption}</p>
              </div>

              {visibleItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Previous image"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#342D26]/20 text-[#342D26] hover:bg-[#F6ECD8] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex((selectedIndex + 1) % visibleItems.length)}
                    aria-label="Next image"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#342D26]/20 text-[#342D26] hover:bg-[#F6ECD8] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
