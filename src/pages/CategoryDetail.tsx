import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeftIcon } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { categories, getCategory } from '../data/categories';
import { productsByCategory } from '../data/products';
import { categoryMessage, whatsappUrl } from '../utils/whatsapp';
import { useInquiry } from '../contexts/InquiryContext';
import { useSeo } from '../hooks/useSeo';
import { EASE } from '../utils/motion';

export function CategoryDetail() {
  const { slug = '' } = useParams();
  const category = getCategory(slug);
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  useSeo({
    title: category ? category.name : 'Category not found',
    description: category?.description,
    image: category?.image,
  });

  if (!category) {
    return (
      <main>
        <PageHeader
          eyebrow="Not Found"
          title="This category doesn’t exist"
          crumbs={[{ label: 'Home', to: '/' }, { label: 'Categories', to: '/categories' }, { label: 'Not found' }]}
        />

        <div className="mx-auto max-w-shell px-5 py-16 sm:px-8">
          <Link to="/categories" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light">
            <ArrowLeftIcon className="h-4 w-4" />
            All categories
          </Link>
        </div>
      </main>
    );
  }

  const items = productsByCategory(category.slug);
  const others = categories.filter((c) => c.slug !== category.slug);

  return (
    <main>
      <PageHeader
        eyebrow={`Category ${category.number}`}
        title={category.name}
        description={category.description}
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Categories', to: '/categories' }, { label: category.name }]}
      />

      <section className="som-lines bg-[#1d1d1d] py-14 text-white sm:py-20" aria-label={`${category.name} products`}>
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <motion.div
            initial={{ clipPath: reduce ? 'inset(0%)' : 'inset(0% 0% 100% 0%)', opacity: reduce ? 0 : 1 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
            className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1.3fr_1fr]"
          >
            <Tilt3DCard intensity={4}>
              <div className="som-pic h-full overflow-hidden border border-white/15 bg-[#161616] shadow-card">
                <img
                  src={category.image}
                  alt={`${category.name} fabric`}
                  className="aspect-[16/9] h-full w-full object-cover object-top scale-[1.04]"
                />
              </div>
            </Tilt3DCard>

            <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#161616] p-7 shadow-card">
              <p className="label-micro text-gold-light">{category.tagline}</p>
              <h2 className="font-display mt-3 text-2xl leading-tight text-white sm:text-3xl">Inquire about this range</h2>
              <p className="mt-3 text-[0.88rem] leading-relaxed text-[#bbbbbb]">
                Share your GSM, width, quantity and end application and we will come back with availability, sample
                details and a quotation.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a
                  href={whatsappUrl(categoryMessage(category.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1FA855] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#188a45]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Inquiry
                </a>
                <button
                  type="button"
                  onClick={() => openInquiry({ category: category.name, product: `${category.name} requirement` })}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-[#111] transition-colors duration-300 hover:bg-gold-light"
                >
                  Request Quotation
                </button>
              </div>
            </div>
          </motion.div>

          {items.length > 0 ? (
            <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-dashed border-white/20 bg-[#161616] p-12 text-center">
              <p className="font-display text-2xl text-white">Listings for this category are being added</p>
              <p className="mx-auto mt-3 max-w-md text-sm text-[#bbbbbb]">
                Send us your requirement in the meantime — our team can confirm what we currently produce in this range.
              </p>
            </div>
          )}

          <div className="mt-14 border-t border-white/10 pt-8">
            <h2 className="label-micro text-white/55">Other categories</h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {others.map((c) => (
                <Link
                  key={c.id}
                  to={`/categories/${c.slug}`}
                  className="rounded-full border border-white/15 bg-[#161616] px-4 py-2 text-xs font-semibold text-white/85 transition-all duration-300 hover:border-gold hover:text-gold-light"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CustomFabricCTA />
    </main>
  );
}
