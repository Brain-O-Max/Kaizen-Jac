'use client';

import { useCallback, useState } from 'react';
import { productImages, type Business, type ProductCategory, type ProductItem } from '@/lib/types';
import { ArrowRight, ChevronRight, Package } from 'lucide-react';
import DetailModal from './DetailModal';
import ImageGallery from './ImageGallery';

// Product categories managed in the admin panel (Kaizen Enterprise tab → Product catalog).
export default function ProductCatalog({ business }: { business: Business }) {
  const [selected, setSelected] = useState<{ item: ProductItem; category: ProductCategory } | null>(null);
  const close = useCallback(() => setSelected(null), []);

  const categories = business.productCategories?.filter((c) => c.items.length > 0) ?? [];
  if (categories.length === 0) return null;

  const selectedImages = selected ? productImages(selected.item) : [];

  return (
    <section id="products" className="py-20 md:py-28 bg-slate-950 text-white border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">

        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-400">
            <Package className="w-4 h-4" />
            <span>Product Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
            Products We Supply
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed">
            Selected product lines from {business.name}. Contact us for availability, specifications and pricing.
          </p>
        </div>

        {categories.map((category) => (
          <div key={category.id} className="space-y-6">
            <div className="space-y-2">
              {category.tag && (
                <div className="inline-block px-2.5 py-1 rounded-md bg-teal-950/70 border border-teal-800/60 text-teal-400 text-[10px] font-bold uppercase tracking-wider">
                  {category.tag}
                </div>
              )}
              <h3 className="text-2xl font-extrabold text-white">{category.title}</h3>
              {category.summary && <p className="text-sm text-slate-400 max-w-3xl">{category.summary}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {category.items.map((item, idx) => {
                const [thumbnail] = productImages(item);
                return (
                  <article
                    key={`${item.name}-${idx}`}
                    className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-teal-700/60 transition-colors overflow-hidden flex flex-col"
                  >
                    {thumbnail && (
                      <button type="button" onClick={() => setSelected({ item, category })} className="block" aria-label={`View details of ${item.name}`}>
                        <img src={thumbnail} alt={item.name} loading="lazy" className="w-full h-44 object-cover" />
                      </button>
                    )}
                    <div className="p-5 space-y-2 flex-1">
                      <h4 className="text-base font-bold text-white">{item.name}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">{item.description}</p>
                    </div>
                    <div className="px-5 py-3 border-t border-slate-800 flex justify-end">
                      <button
                        type="button"
                        onClick={() => setSelected({ item, category })}
                        className="flex items-center gap-1 text-xs font-semibold text-teal-400 hover:text-teal-300 transition-colors"
                      >
                        <span>View Details</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}

        <div className="text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-teal-600 hover:bg-teal-500 shadow-md transition-all"
          >
            <span>Inquire About Our Products</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>

      {selected && (
        <DetailModal
          label={selected.category.tag || selected.category.title}
          labelClass="text-teal-400"
          title={selected.item.name}
          onClose={close}
          footer={
            <>
              <button type="button" onClick={close} className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200">
                Close
              </button>
              <a href="#contact" onClick={close} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-xs font-bold text-white shadow-md">
                Inquire About This Product <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </>
          }
        >
          {selectedImages.length > 0 && (
            <ImageGallery images={selectedImages} alt={selected.item.name} heightClass="h-56 sm:h-80 rounded-xl" thumbnails />
          )}
          <div className="text-xs text-slate-400">
            Category: <span className="font-semibold text-slate-200">{selected.category.title}</span>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">{selected.item.description}</p>
        </DetailModal>
      )}
    </section>
  );
}
