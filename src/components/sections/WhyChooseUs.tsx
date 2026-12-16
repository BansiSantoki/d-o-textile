import { motion, useReducedMotion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
import { whyChooseUs } from '../../data/content';
import { SectionHeading } from '../SectionHeading';
import { EASE } from '../../utils/motion';

export function WhyChooseUs() {
  const reduce = useReducedMotion();

  return (
    <section className="som-lines bg-[#1d1d1d] py-12 text-white sm:py-16" aria-labelledby="why-heading">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Us"
          title={<span id="why-heading">Why Businesses Choose Us</span>}
          description="Eight reasons buyers keep coming back — all of them about predictability rather than promises."
          align="center"
          className="mx-auto"
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 7) * 0.06 }}
              whileHover={reduce ? undefined : { y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#161616] p-6 transition-all duration-500 hover:border-gold/50 hover:shadow-lift"
            >
              <span
                className="absolute left-0 top-0 h-[2px] w-0 bg-gold transition-all duration-500 group-hover:w-full"
                aria-hidden="true"
              />
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-light transition-transform duration-300 group-hover:scale-110">
                <CheckIcon className="h-4 w-4" />
              </span>
              <h3 className="font-display mt-5 text-lg leading-tight text-white">{item.title}</h3>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-[#bbbbbb] transition-colors duration-300 group-hover:text-white/90">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
