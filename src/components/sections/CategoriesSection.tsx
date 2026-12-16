import { Link } from 'react-router-dom';
import { ArrowRightIcon, ArrowUpRightIcon } from 'lucide-react';
import { categories } from '../../data/categories';
import { CategoryCard } from '../CategoryCard';
import { SectionHeading } from '../SectionHeading';
import { ButtonLink } from '../Button';
import { Reveal } from '../Reveal';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { useInquiry } from '../../contexts/InquiryContext';
import { categoryMessage, whatsappUrl } from '../../utils/whatsapp';
import type { Category } from '../../types';

function CircleCategoryItem({ category }: { category: Category }) {
  const { openInquiry } = useInquiry();

  return (
    <div className="group flex w-64 shrink-0 flex-col items-center px-3 sm:w-72 sm:px-4">
      <Link
        to={`/categories/${category.slug}`}
        aria-label={`Explore ${category.name}`}
        className="relative block h-52 w-52 overflow-hidden rounded-full border-2 border-white/15 bg-[#111] p-1.5 shadow-lift transition-all duration-500 group-hover:border-gold group-hover:shadow-gold sm:h-60 sm:w-60"
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#1d1d1d]">
          <img
            src={category.image}
            alt={category.name}
            loading="lazy"
            className="h-full w-full object-cover object-top scale-[1.06] transition-transform duration-700 ease-out group-hover:scale-[1.15]"
          />
          <span
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#111]/70 via-transparent to-transparent"
            aria-hidden="true"
          />
          <span className="text-stroke-overlay font-display absolute left-1/2 top-3 -translate-x-1/2 text-2xl font-bold opacity-90 transition-transform duration-500 group-hover:scale-110">
            {category.number}
          </span>
        </div>
      </Link>

      <h3 className="font-display mt-4 line-clamp-2 min-h-[2.8rem] text-center text-lg leading-snug text-white transition-colors duration-300 group-hover:text-gold-light">
        <Link to={`/categories/${category.slug}`}>{category.name}</Link>
      </h3>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
        <Link
          to={`/categories/${category.slug}`}
          className="inline-flex items-center gap-1 rounded-full border border-white/20 px-3 py-1.5 text-[0.68rem] font-semibold text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-[#111]"
        >
          Explore
          <ArrowUpRightIcon className="h-3 w-3" />
        </Link>

        <button
          type="button"
          onClick={() => openInquiry({ category: category.name, product: `${category.name} requirement` })}
          className="inline-flex items-center justify-center rounded-full bg-gold px-3 py-1.5 text-[0.68rem] font-semibold text-[#111] transition-all duration-300 hover:bg-gold-light"
        >
          Inquiry
        </button>

        <a
          href={whatsappUrl(categoryMessage(category.name))}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`WhatsApp inquiry for ${category.name}`}
          className="inline-flex items-center gap-1 rounded-full bg-[#1FA855] px-3 py-1.5 text-[0.68rem] font-semibold text-white transition-all duration-300 hover:bg-[#188a45]"
        >
          <WhatsAppIcon className="h-3 w-3" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}

export function CategoriesSection({
  limit,
  layout = 'circle-marquee',
}: {
  limit?: number;
  layout?: 'grid' | 'circle-marquee';
}) {
  const list = limit ? categories.slice(0, limit) : categories;
  const marqueeList = [...list, ...list];

  return (
    <section
      className="overflow-hidden border-y border-white/10 bg-[#161616] py-12 text-white sm:py-16"
      aria-labelledby="categories-heading"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Fabric Range"
            title={<span id="categories-heading">Explore Our Fabric Categories</span>}
            description="Six working categories, each produced to an agreed specification. Start with the range closest to your requirement — or brief us on a construction of your own."
          />

          <Reveal delay={0.2}>
            <ButtonLink to="/categories" variant="outline" size="md" className="whitespace-nowrap">
              All Categories
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>
      </div>

      {layout === 'circle-marquee' ? (
        <div className="relative mt-14">
          {/* Edge gradient fades for seamless right-to-left horizontal scroll */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#161616] to-transparent sm:w-24"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#161616] to-transparent sm:w-24"
            aria-hidden="true"
          />

          <div className="no-scrollbar overflow-x-auto sm:overflow-hidden">
            <div className="marq-track-slow py-2">
              {marqueeList.map((category, i) => (
                <CircleCategoryItem key={`${category.id}-${i}`} category={category} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto mt-12 grid max-w-shell grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {list.map((category, i) => (
            <CategoryCard key={category.id} category={category} index={i} />
          ))}
        </div>
      )}
    </section>
  );
}
