import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/sections/AboutSection';
import { StatsSection } from '../components/sections/StatsSection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { RevealItem, StaggerGroup } from '../components/Reveal';
import { useSeo } from '../hooks/useSeo';

const pillars = [
  {
    eyebrow: 'Our Mission',
    title: 'Specification-Led Consistency',
    body: 'Every construction begins with agreed GSM, width, composition, weave, and finish parameters—checked during weaving and again before packing so repeat orders match approved references.',
  },
  {
    eyebrow: 'Our Vision',
    title: 'Long-Term B2B Mill Partnership',
    body: 'To be a dependable textile manufacturing partner for apparel, uniform, home textile, and industrial buyers arriving with either standard range needs or custom development briefs.',
  },
  {
    eyebrow: 'Our Business Approach',
    title: 'Direct Communication, No Middlemen',
    body: 'Requirements, sampling, and bulk schedules are handled directly by our sales and production team—supporting both domestic programmes and international inquiries.',
  },
];

export function About() {
  useSeo({
    title: 'About Us',
    description:
      'A B2B textile manufacturer producing woven fabrics to specification — bulk supply, repeat orders and custom development.',
  });

  return (
    <main>
      <PageHeader
        eyebrow="About Us"
        title="Built around the specification"
        description="We work with buyers who need a construction produced correctly, consistently, and on a schedule they can plan around."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
      />

      <AboutSection showCta={false} />

      <section className="border-y border-white/10 bg-[#161616] py-16 text-white sm:py-24" aria-label="Mission, Vision and Approach">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <StaggerGroup className="grid grid-cols-1 gap-6 md:grid-cols-3" gap={0.1}>
            {pillars.map((pillar) => (
              <RevealItem key={pillar.eyebrow}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#1d1d1d] p-7 shadow-card">
                  <p className="label-micro text-gold-light">{pillar.eyebrow}</p>
                  <h2 className="font-display mt-3 text-2xl leading-tight text-white">{pillar.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#bbbbbb]">{pillar.body}</p>
                </div>
              </RevealItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <StatsSection />
      <WhyChooseUs />
      <CustomFabricCTA />
    </main>
  );
}
