import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { products } from '../../data/products';
import { ProductCard } from '../ProductCard';
import { SectionHeading } from '../SectionHeading';
import { ButtonLink } from '../Button';
import { Reveal } from '../Reveal';

export function FeaturedProducts({ limit = 6 }: { limit?: number }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  });
  const stripX = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['2%', '-10%']);

  return (
    <section className="som-lines bg-[#1d1d1d] py-20 text-white sm:py-28" aria-labelledby="featured-heading">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Catalogue"
            title={<span id="featured-heading">Selected fabrics from our range</span>}
            description="Specifications shown are working references. Confirm your exact requirement with our team before sampling."
          />

          <Reveal delay={0.2}>
            <ButtonLink to="/products" variant="outline" size="md" className="whitespace-nowrap">
              View Full Catalogue ({products.length})
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, limit).map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>

      {/* Scroll-Driven Horizontal Fabric Swatch Strip */}
      <div ref={trackRef} className="mt-16 overflow-hidden border-y border-white/10 bg-[#161616] py-6">
        <div className="mx-auto mb-4 flex max-w-shell items-center justify-between px-5 sm:px-8">
          <p className="label-micro text-gold-light">Complete Mill Range · {products.length} Constructions</p>
          <Link to="/products" className="text-xs font-semibold text-white underline underline-offset-4 hover:text-gold-light">
            Browse all specs
          </Link>
        </div>
        <motion.div style={{ x: stripX }} className="flex w-max gap-4 px-5 sm:px-8">
          {products.map((p) => (
            <Link
              key={p.id}
              to={`/products/${p.slug}`}
              className="group flex w-64 shrink-0 items-center gap-3.5 rounded-xl border border-white/10 bg-[#1d1d1d] p-2.5 transition-all duration-300 hover:border-gold/60"
            >
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-[#141414]">
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-medium text-white group-hover:text-gold-light">
                  {p.name}
                </p>
              </div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
