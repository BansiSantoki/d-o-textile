import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import type { Product } from '../types';
import { Tilt3DCard } from './Tilt3DCard';
import { WhatsAppIcon } from './WhatsAppIcon';
import { useInquiry } from '../contexts/InquiryContext';
import { productMessage, whatsappUrl } from '../utils/whatsapp';
import { EASE } from '../utils/motion';

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: EASE, delay: Math.min(index, 6) * 0.06 }}
      className="h-full"
    >
      <Tilt3DCard intensity={5}>
        <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161616] p-3.5 shadow-card transition-all duration-500 hover:border-gold/50 hover:shadow-lift sm:p-4">
          <Link
            to={`/products/${product.slug}`}
            aria-label={`Explore ${product.name}`}
            className="relative block aspect-[4/3] overflow-hidden rounded-tl-[36px] rounded-br-[36px] bg-[#222]"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111]/80 via-transparent to-transparent"
              aria-hidden="true"
            />
            <h3 className="font-display absolute bottom-3.5 left-4 right-4 truncate text-lg leading-tight text-white drop-shadow transition-colors duration-300 group-hover:text-gold-light">
              {product.name}
            </h3>
          </Link>

          <div className="mt-3.5 grid grid-cols-3 gap-1.5 sm:gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-full border border-white/20 px-1.5 py-2 text-[0.65rem] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111] sm:px-2.5 sm:text-[0.7rem]"
            >
              Explore
              <ArrowUpRightIcon className="h-3 w-3 shrink-0" />
            </Link>

            <button
              type="button"
              onClick={() =>
                openInquiry({
                  product: product.name,
                  category: product.category,
                  gsm: product.gsm,
                  width: product.width,
                })
              }
              className="inline-flex items-center justify-center rounded-full bg-gold px-1.5 py-2 text-[0.65rem] font-semibold text-[#111] transition-all duration-300 hover:bg-gold-light sm:px-2.5 sm:text-[0.7rem]"
            >
              Inquiry
            </button>

            <a
              href={whatsappUrl(productMessage(product))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`WhatsApp inquiry for ${product.name}`}
              className="inline-flex items-center justify-center gap-1 rounded-full bg-[#1FA855] px-1.5 py-2 text-[0.65rem] font-semibold text-white transition-all duration-300 hover:bg-[#188a45] sm:px-2.5 sm:text-[0.7rem]"
            >
              <WhatsAppIcon className="h-3 w-3 shrink-0" />
              WhatsApp
            </a>
          </div>
        </div>
      </Tilt3DCard>
    </motion.article>
  );
}
