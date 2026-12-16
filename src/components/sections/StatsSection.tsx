import { stats } from '../../data/content';
import { Counter } from '../Counter';
import { RevealItem, StaggerGroup } from '../Reveal';

/**
 * SomTexFab .numbers.crev-num layout: large alternating solid & stroked display numbers
 * with subtle architectural framing boxes.
 */
export function StatsSection() {
  return (
    <section className="som-lines border-y border-white/10 bg-[#1d1d1d] py-10 text-white sm:py-14" aria-label="Business statistics">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <StaggerGroup className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5" gap={0.08}>
          {stats.map((stat, idx) => (
            <RevealItem key={stat.label} y={16}>
              <div className="relative pl-6">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-3 -top-3 left-0 w-20 border-2 border-white/[0.04]"
                />
                <p
                  className={`font-display relative text-[2.8rem] font-extrabold leading-none sm:text-[3.6rem] ${
                    idx % 2 === 0 ? 'text-stroke' : 'text-white'
                  }`}
                >
                  <Counter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="relative mt-4 text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-white/90">
                  {stat.label}
                </p>
                <p className="relative mt-1 text-[0.68rem] italic text-white/50">{stat.note}</p>
              </div>
            </RevealItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
