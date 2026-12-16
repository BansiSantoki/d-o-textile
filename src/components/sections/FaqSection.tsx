import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRightIcon, PlusIcon } from 'lucide-react';
import { faqs } from '../../data/content';
import { SectionHeading } from '../SectionHeading';
import { ButtonLink } from '../Button';
import { EASE } from '../../utils/motion';

export function FaqSection({ previewLimit, topOffset = false }: { previewLimit?: number; topOffset?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const list = previewLimit ? faqs.slice(0, previewLimit) : faqs;

  return (
    <section
      className={`border-y border-white/10 bg-[#161616] text-white ${
        topOffset ? 'pb-12 pt-[104px] sm:pb-16 sm:pt-[118px]' : 'py-12 sm:py-16'
      }`}
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto grid max-w-shell grid-cols-1 gap-8 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="FAQ"
            title={<span id="faq-heading">Questions buyers usually ask</span>}
            description="Anything not covered here can be answered directly on WhatsApp during business hours."
          />

          {previewLimit && previewLimit < faqs.length && (
            <div className="mt-8">
              <ButtonLink to="/faq" variant="outline" size="md">
                View All {faqs.length} FAQs
                <ArrowRightIcon className="h-4 w-4" />
              </ButtonLink>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#1d1d1d] px-6 py-2 shadow-card sm:px-8">
          {list.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={faq.question}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, ease: EASE, delay: Math.min(i, 6) * 0.04 }}
                className="border-b border-white/10 last:border-b-0"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-start justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={`text-[0.96rem] font-semibold transition-colors duration-300 ${
                        isOpen ? 'text-gold-light' : 'text-white'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className={`mt-0.5 shrink-0 ${isOpen ? 'text-gold-light' : 'text-white/50'}`}
                    >
                      <PlusIcon className="h-4 w-4" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${i}`}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reduce ? 0.15 : 0.36, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 pr-8 text-[0.9rem] leading-relaxed text-[#bbbbbb]">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
