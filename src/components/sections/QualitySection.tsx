import { motion, useReducedMotion } from 'framer-motion';
import { CheckIcon } from 'lucide-react';
import { qualityPoints } from '../../data/content';
import { Reveal, RevealItem, StaggerGroup } from '../Reveal';
import { Tilt3DCard } from '../Tilt3DCard';
import { EASE } from '../../utils/motion';

const QUALITY_IMAGE = '/images/quality/quality-swatch.jpg';

interface QualitySectionProps {
  topOffset?: boolean;
}

export function QualitySection({ topOffset = false }: QualitySectionProps) {
  const reduce = useReducedMotion();

  return (
    <section
      className={`border-y border-white/10 bg-[#161616] text-white ${
        topOffset ? 'pb-12 pt-[104px] sm:pb-16 sm:pt-[118px]' : 'py-12 sm:py-16'
      }`}
      aria-labelledby="quality-heading"
    >
      <div className="mx-auto grid max-w-shell grid-cols-1 items-start gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12">
        <div className="lg:sticky lg:top-24">
          <Reveal y={12} duration={0.5}>
            <span className="dot-titl">Quality Assurance</span>
          </Reveal>
          <Reveal y={22} delay={0.06}>
            <h2 id="quality-heading" className="font-display mt-4 max-w-md text-[2rem] leading-[1.12] text-white sm:text-[2.65rem]">
              Quality Is Built Into Every Meter.
            </h2>
          </Reveal>
          <Reveal y={18} delay={0.12}>
            <p className="mt-3 max-w-md text-[0.95rem] leading-relaxed text-[#bbbbbb]">
              Checks happen while the fabric is on the loom and again before it is packed — so deviations are caught
              inside the lot, not after delivery.
            </p>
          </Reveal>

          <Tilt3DCard intensity={5}>
            <motion.div
              className="som-pic mt-6 overflow-hidden border border-white/15 bg-[#111] shadow-lift"
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.65, ease: EASE }}
            >
              <img
                src={QUALITY_IMAGE}
                alt="Close-up fabric inspection showing consistent weave surface"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </motion.div>
          </Tilt3DCard>
        </div>

        <StaggerGroup className="space-y-4" gap={0.08}>
          {qualityPoints.map((point, i) => (
            <RevealItem key={point.title}>
              <div className="group flex items-start gap-5 rounded-2xl border border-white/10 bg-[#1d1d1d] p-6 transition-all duration-300 hover:border-gold/50 hover:shadow-card">
                <motion.span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold/10 text-gold-light transition-transform duration-300 group-hover:scale-105"
                  initial={{ scale: reduce ? 1 : 0.85, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.04 + i * 0.03 }}
                >
                  <CheckIcon className="h-4 w-4" />
                </motion.span>
                <div>
                  <h3 className="font-display text-xl leading-tight text-white">{point.title}</h3>
                  <p className="mt-1.5 text-[0.87rem] leading-relaxed text-[#bbbbbb]">{point.description}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
