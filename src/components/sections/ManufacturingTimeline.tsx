import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { manufacturingSteps } from '../../data/content';
import { SectionHeading } from '../SectionHeading';
import { Tilt3DCard } from '../Tilt3DCard';
import { EASE } from '../../utils/motion';

/**
 * SomTexFab-inspired interactive tabbed manufacturing showcase:
 * clicking any of the 6 production stages reveals its imagery and specification note.
 */
interface ManufacturingTimelineProps {
  topOffset?: boolean;
}

export function ManufacturingTimeline({ topOffset = false }: ManufacturingTimelineProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const reduce = useReducedMotion();
  const activeStep = manufacturingSteps[activeIdx];

  return (
    <section
      className={`border-y border-white/10 bg-[#161616] text-white ${
        topOffset ? 'pb-12 pt-[104px] sm:pb-16 sm:pt-[118px]' : 'py-12 sm:py-16'
      }`}
      aria-labelledby="manufacturing-heading"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="Manufacturing Process"
          title={<span id="manufacturing-heading">Manufacturing Excellence</span>}
          description="Six controlled stages, from raw material through to dispatch. Select any stage to inspect our workflow."
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: SomTexFab .som-pic Large Interactive Stage Visual */}
          <div className="lg:col-span-6">
            <Tilt3DCard intensity={4}>
              <div className="som-pic relative aspect-[4/3] overflow-hidden border border-white/15 bg-[#111] shadow-lift">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeStep.number}
                    src={activeStep.image}
                    alt={`${activeStep.title} stage in the manufacturing process`}
                    initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111]/85 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-stroke-gold-overlay font-display text-4xl font-bold">{activeStep.number}</span>
                  <h3 className="font-display mt-1 text-2xl text-white">{activeStep.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#dddddd]">{activeStep.description}</p>
                </div>
              </div>
            </Tilt3DCard>
          </div>

          {/* Right Column: Interactive Tabbed Steps List */}
          <div className="lg:col-span-6">
            <ol className="divide-y divide-white/10 border-y border-white/10">
              {manufacturingSteps.map((step, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <li key={step.number}>
                    <button
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      onMouseEnter={() => setActiveIdx(idx)}
                      className={`group flex w-full items-start justify-between gap-5 py-5 text-left transition-all duration-300 ${
                        isActive ? 'pl-3' : 'hover:pl-2'
                      }`}
                    >
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span
                          className={`font-display text-2xl font-bold transition-colors sm:text-3xl ${
                            isActive ? 'text-gold-light' : 'text-stroke [--stroke-bg:#161616] opacity-60 group-hover:opacity-100'
                          }`}
                        >
                          {step.number}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-xl transition-colors sm:text-2xl ${
                              isActive ? 'text-white' : 'text-white/75 group-hover:text-white'
                            }`}
                          >
                            {step.title}
                          </h3>
                          <p
                            className={`mt-1.5 text-[0.84rem] leading-relaxed transition-all duration-300 ${
                              isActive ? 'text-[#cccccc]' : 'text-white/50 line-clamp-1'
                            }`}
                          >
                            {step.description}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRightIcon
                        className={`mt-1.5 h-5 w-5 shrink-0 transition-all duration-300 ${
                          isActive ? 'rotate-45 text-gold-light' : 'text-white/35 group-hover:text-white'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
