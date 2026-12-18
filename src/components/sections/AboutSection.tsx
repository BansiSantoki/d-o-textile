import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRightIcon, CheckIcon } from 'lucide-react';
import { aboutStory } from '../../data/content';
import { Reveal, RevealItem, StaggerGroup } from '../Reveal';
import { ButtonLink } from '../Button';
import { Tilt3DCard } from '../Tilt3DCard';
import { EASE } from '../../utils/motion';

const ABOUT_PRIMARY = '/images/about/about-01.jpg';
const ABOUT_SECONDARY = '/images/about/about-02.jpg';

export function AboutSection({ showCta = true, topOffset = false }: { showCta?: boolean; topOffset?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-5%', '5%']);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-[#1d1d1d] text-white ${
        topOffset ? 'pb-12 pt-[104px] sm:pb-16 sm:pt-[118px]' : 'py-12 sm:py-16'
      }`}
      aria-labelledby="about-heading"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        {/* Top Row: Clean 5/7 split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal y={12} duration={0.5}>
              <span className="dot-titl">{aboutStory.eyebrow}</span>
            </Reveal>
            <Reveal y={22} delay={0.08}>
              <h2 id="about-heading" className="font-display mt-4 text-[2rem] leading-[1.12] text-white sm:text-[2.65rem]">
                {aboutStory.heading}
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <StaggerGroup className="space-y-3.5" gap={0.08} delay={0.08}>
              {aboutStory.paragraphs.map((p) => (
                <RevealItem key={p.slice(0, 24)}>
                  <p className="text-[0.95rem] leading-relaxed text-[#cccccc]">{p}</p>
                </RevealItem>
              ))}
            </StaggerGroup>

            {showCta && (
              <Reveal delay={0.18} className="mt-6">
                <ButtonLink to="/about" variant="outline" size="md">
                  More Details
                  <ArrowUpRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </ButtonLink>
              </Reveal>
            )}
          </div>
        </div>

        {/* Bottom Row: Signature Double-Image Overlap + Capabilities */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="relative lg:col-span-6">
            <div className="relative pb-8 sm:pb-10">
              <Tilt3DCard intensity={4}>
                <motion.div
                  initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="som-pic relative w-[84%] overflow-hidden border border-white/15 bg-[#161616] shadow-lift sm:w-[76%]"
                >
                  <motion.div style={{ y: parallaxY }} className="aspect-[16/11]">
                    <img
                      src={ABOUT_PRIMARY}
                      alt="Luminous pink woven textile drape showcasing Raisha fabric finish"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </motion.div>
              </Tilt3DCard>

              <motion.div
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.6, ease: EASE, delay: 0.12 }}
                className="som-pic absolute bottom-0 right-0 w-[44%] overflow-hidden border-l-[8px] border-t-[8px] border-[#1d1d1d] bg-[#161616] shadow-lift sm:w-[38%]"
              >
                <div className="aspect-square">
                  <img
                    src={ABOUT_SECONDARY}
                    alt="Sheer blush striped sequin textile weave texture"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="label-micro text-gold-light">Manufacturing Capabilities</p>
            <h3 className="font-display mt-2 text-2xl text-white">Specification-led textile production</h3>
            <StaggerGroup className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2" gap={0.05}>
              {aboutStory.capabilities.map((c) => (
                <RevealItem key={c} y={10}>
                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#161616] px-4 py-3 text-sm font-medium text-white/90">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/45 bg-gold/10 text-gold-light">
                      <CheckIcon className="h-3.5 w-3.5" />
                    </span>
                    {c}
                  </div>
                </RevealItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
