import { exportServices } from '../../data/content';
import { SectionHeading } from '../SectionHeading';
import { RevealItem, StaggerGroup } from '../Reveal';
import { ExportGlobe } from '../ExportGlobe';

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
            <ExportGlobe />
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
