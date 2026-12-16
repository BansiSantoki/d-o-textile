import { motion, useReducedMotion } from 'framer-motion';
import { exportServices } from '../../data/content';
import { SectionHeading } from '../SectionHeading';
import { RevealItem, StaggerGroup } from '../Reveal';
import { EASE } from '../../utils/motion';

const routes = [
  'M60 130 C 150 60, 260 60, 340 110',
  'M60 130 C 140 190, 250 210, 360 170',
  'M60 130 C 120 100, 180 90, 250 82',
];

const points: Array<[number, number]> = [
  [60, 130],
  [340, 110],
  [360, 170],
  [250, 82],
  [180, 152],
  [300, 140],
];

function RouteMap() {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#161616] p-6 shadow-card">
      <svg
        viewBox="0 0 420 240"
        className="h-auto w-full"
        role="img"
        aria-label="Illustrative map showing inquiry and dispatch routes"
      >
        <defs>
          <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="1.4" cy="1.4" r="1.1" fill="rgba(255,255,255,0.14)" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="420" height="240" fill="url(#dots)" />

        {routes.map((d, i) => (
          <motion.path
            key={d}
            d={d}
            fill="none"
            stroke="#B79A68"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="4 6"
            initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 0.95 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: reduce ? 0.3 : 1.5, ease: EASE, delay: 0.15 + i * 0.25 }}
          />
        ))}

        {points.map(([cx, cy], i) => (
          <motion.g
            key={`${cx}-${cy}`}
            initial={{ opacity: 0, scale: reduce ? 1 : 0.4 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.4 + i * 0.12 }}
            style={{ transformOrigin: `${cx}px ${cy}px` }}
          >
            <circle cx={cx} cy={cy} r="9" fill="rgba(183,154,104,0.22)" />
            <circle cx={cx} cy={cy} r="3.5" fill="#D3BA8D" />
          </motion.g>
        ))}
      </svg>
      <p className="mt-4 text-[0.7rem] italic text-white/50">
        Illustrative only — routes shown do not represent specific shipping lanes or claims.
      </p>
    </div>
  );
}

interface ExportSectionProps {
  topOffset?: boolean;
}

export function ExportSection({ topOffset = false }: ExportSectionProps) {
  return (
    <section
      className={`bg-[#1d1d1d] text-white ${
        topOffset ? 'pb-12 pt-[104px] sm:pb-16 sm:pt-[118px]' : 'py-12 sm:py-16'
      }`}
      aria-labelledby="export-heading"
    >
      <div className="mx-auto grid max-w-shell grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <SectionHeading
            eyebrow="Export & Logistics"
            title={<span id="export-heading">Supply support, domestic and overseas</span>}
            description="We coordinate samples, bulk dispatch and documentation with your team and your forwarder. Timelines and terms are confirmed per order."
          />

          <div className="mt-7">
            <RouteMap />
          </div>
        </div>

        <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2" gap={0.08}>
          {exportServices.map((service, idx) => (
            <RevealItem key={service.title}>
              <div className="group h-full rounded-2xl border border-white/10 bg-[#161616] p-6 transition-all duration-300 hover:border-gold/50 hover:shadow-card">
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  0{idx + 1}
                </span>
                <h3 className="font-display mt-2 text-lg leading-tight text-white">{service.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-[#bbbbbb]">{service.description}</p>
              </div>
            </RevealItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
