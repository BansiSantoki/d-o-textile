import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRightIcon } from 'lucide-react';
import { customFabricSpecs } from '../../data/content';
import { ThreadLines } from '../ThreadLines';
import { useInquiry } from '../../contexts/InquiryContext';
import { EASE } from '../../utils/motion';

const BG = '/toWEBP/product-16.webp';

export function CustomFabricCTA() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-9%', '9%']);

  return (
    <section
      ref={ref}
      className="relative isolate overflow-hidden border-y border-white/10 bg-[#111111] py-14 text-white sm:py-20"
      aria-labelledby="custom-heading"
    >
      <motion.div className="absolute inset-[-12%] -z-10" style={{ y }}>
        <img src={BG} alt="" aria-hidden="true" className="h-full w-full object-cover opacity-20" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-[#111111]/75" aria-hidden="true" />
      <ThreadLines count={8} color="rgba(255,255,255,0.05)" />

      <div className="relative mx-auto max-w-shell px-5 text-center sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <span className="dot-titl">Custom Fabric Development</span>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h2
            id="custom-heading"
            initial={{ y: reduce ? 0 : '110%', opacity: reduce ? 0 : 1 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.08 }}
            className="font-display mx-auto mt-6 max-w-4xl text-[2.25rem] uppercase leading-[1.08] text-white sm:text-[3.5rem]"
          >
            Looking for a <span className="text-stroke">Custom</span> Fabric?
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          className="mx-auto mt-5 max-w-xl text-[0.98rem] leading-relaxed text-[#cccccc]"
        >
          Share your fabric requirements with our team and let us help you develop the right solution.
        </motion.p>

        <motion.ul
          className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2.5"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.24 } } }}
        >
          {customFabricSpecs.map((spec) => (
            <motion.li
              key={spec}
              variants={{
                hidden: { opacity: 0, y: reduce ? 0 : 10 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
              }}
              className="rounded-full border border-white/20 bg-[#161616] px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-white/90"
            >
              {spec}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE, delay: 0.45 }}
          className="mt-10"
        >
          <button
            type="button"
            onClick={() => openInquiry({ product: 'Custom fabric development', category: 'Custom Fabric Development' })}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gold px-8 py-4 text-sm font-semibold text-[#111] shadow-gold transition-all duration-300 hover:bg-gold-light hover:px-9"
          >
            Discuss Your Requirement
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
