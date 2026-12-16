import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../utils/motion';
import { Tilt3DCard } from './Tilt3DCard';

interface ProductGalleryProps {
  images: string[];
  alt: string;
}

export function ProductGallery({ images, alt }: ProductGalleryProps) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const gallery = images.length ? images : [];

  return (
    <div>
      <Tilt3DCard intensity={4}>
        <div className="som-pic group relative aspect-[4/5] overflow-hidden border border-white/15 bg-[#161616] shadow-card sm:aspect-[4/3] lg:aspect-[4/5]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={gallery[active]}
              src={gallery[active]}
              alt={`${alt} — view ${active + 1} of ${gallery.length}`}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 1.01 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
            />
          </AnimatePresence>
        </div>
      </Tilt3DCard>

      {gallery.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">
          {gallery.map((image, i) => (
            <button
              key={image + i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === active}
              className={`relative h-20 w-20 overflow-hidden rounded-xl border transition-all duration-300 sm:h-24 sm:w-24 ${
                i === active ? 'border-gold shadow-gold' : 'border-white/15 opacity-65 hover:border-white/45 hover:opacity-100'
              }`}
            >
              <img src={image} alt="" loading="lazy" className="h-full w-full object-cover object-top scale-[1.06]" />
              {i === active && (
                <motion.span
                  layoutId="thumb-underline"
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-gold"
                  transition={{ duration: 0.35, ease: EASE }}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
