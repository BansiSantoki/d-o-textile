import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import type { Product } from '../types';
import { useInquiry } from '../contexts/InquiryContext';
import { WhatsAppIcon } from './WhatsAppIcon';
import { productMessage, whatsappUrl } from '../utils/whatsapp';
import { EASE } from '../utils/motion';

interface ProductShowcaseSliderProps {
  items: Product[];
}

/**
 * SomTexFab-style full-bleed curved product showcase slider:
 * - Left: uppercase product metadata, oversized product title, INQUIRY NOW + Explore/WhatsApp CTAs, oval counter (01 — 012)
 * - Right: sweeping circular-arc fabric visual; clicking the product image or arrows advances to the next product
 */
export function ProductShowcaseSlider({ items }: ProductShowcaseSliderProps) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  const total = items.length;
  const safeIndex = total > 0 ? index % total : 0;
  const current = items[safeIndex];

  const nextProduct = useCallback(() => {
    if (total <= 1) return;
    setIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevProduct = useCallback(() => {
    if (total <= 1) return;
    setIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') nextProduct();
      if (e.key === 'ArrowLeft') prevProduct();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nextProduct, prevProduct]);

  if (!current) return null;

  const pad2 = (n: number) => String(n).padStart(2, '0');
  const pad3 = (n: number) => String(n).padStart(3, '0');

  return (
    <section
      aria-label="Interactive product showcase"
      className="relative mt-[78px] overflow-hidden border-b border-white/10 bg-[#181818] text-white lg:min-h-[calc(100vh-78px)]"
    >
      {/* Right Sweeping Curved Fabric Visual (Click to open next product) */}
      <div
        onClick={nextProduct}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            nextProduct();
          }
        }}
        aria-label={`Viewing ${current.name}. Click to open next product`}
        className="group relative aspect-[4/3] max-h-[38vh] w-full cursor-pointer overflow-hidden sm:aspect-[16/10] sm:max-h-[44vh] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:h-full lg:max-h-none lg:w-[70%]"
      >
        <div
          className="h-full w-full overflow-hidden lg:[clip-path:circle(82%_at_86%_42%)]"
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={current.id}
              src={current.image}
              alt={current.name}
              initial={{ opacity: 0.25, scale: reduce ? 1 : 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.25 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </AnimatePresence>
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181818]/75 via-transparent to-[#181818]/20 lg:bg-gradient-to-r lg:from-[#181818]/40 lg:via-transparent lg:to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Subtle click-for-next hint badge on hover */}
        <span className="pointer-events-none absolute right-6 top-6 hidden rounded-full border border-white/25 bg-[#111]/75 px-3.5 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-white/85 opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 lg:inline-flex">
          Click for next product →
        </span>
      </div>

      {/* Left Editorial Content + Bottom Oval Counter + Bottom-Right Arrows */}
      <div className="relative z-10 mx-auto flex max-w-shell flex-col justify-between px-5 py-6 sm:px-8 sm:py-8 lg:pointer-events-none lg:min-h-[calc(100vh-78px)] lg:py-12">
        <div className="hidden lg:block" aria-hidden="true" />

        {/* Left Info Block */}
        <div className="pointer-events-auto max-w-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: reduce ? 0 : 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -10 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <div className="space-y-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-white/75">
                <p>CATEGORY: {current.category}</p>
                <p>GSM: {current.gsm}</p>
              </div>

              <h1 className="font-display mt-5 text-4xl font-bold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
                {current.name}
              </h1>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      product: current.name,
                      category: current.category,
                      gsm: current.gsm,
                      width: current.width,
                    })
                  }
                  className="inline-flex items-center justify-center rounded border border-white/45 bg-transparent px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:border-gold hover:bg-gold hover:text-[#111]"
                >
                  Inquiry Now
                </button>

                <Link
                  to={`/products/${current.slug}`}
                  className="inline-flex items-center gap-1.5 rounded border border-white/20 bg-[#111]/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-white/90 transition-colors hover:border-white hover:text-white"
                >
                  Explore
                  <ArrowUpRightIcon className="h-3.5 w-3.5" />
                </Link>

                <a
                  href={whatsappUrl(productMessage(current))}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp inquiry for ${current.name}`}
                  className="inline-flex items-center gap-1.5 rounded bg-[#1FA855] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#188a45]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Controls Bar: Oval Counter (Left) + Arrows (Right) */}
        <div className="pointer-events-auto mt-6 flex items-center justify-between gap-4 lg:mt-0">
          <div className="inline-flex items-center rounded-full border border-white/35 bg-[#181818]/80 px-5 py-2 text-xs font-semibold tracking-[0.22em] text-white/90 backdrop-blur">
            {pad2(safeIndex + 1)} — {pad3(total)}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={prevProduct}
              aria-label="Previous product"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111]/60 text-white backdrop-blur transition-all duration-300 hover:border-gold hover:bg-gold hover:text-[#111]"
            >
              <ArrowLeftIcon className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={nextProduct}
              aria-label="Next product"
              className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#111]/60 text-white backdrop-blur transition-all duration-300 hover:border-gold hover:bg-gold hover:text-[#111]"
            >
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
