import { PageHeader } from '../components/PageHeader';
import { QualitySection } from '../components/sections/QualitySection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { FaqSection } from '../components/sections/FaqSection';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { useSeo } from '../hooks/useSeo';

export function Quality() {
  useSeo({
    title: 'Quality',
    description:
      'Quality inspection, consistent specifications, fabric testing, production monitoring and packing quality across every lot.',
  });

  return (
    <main>
      <PageHeader
        eyebrow="Quality Assurance"
        title="Quality Is Built Into Every Meter."
        description="Checks happen while the fabric is on the loom and again before it is packed — so deviations are caught inside the lot, not after delivery."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Quality' }]}
      />

      <QualitySection />
      <WhyChooseUs />
      <FaqSection previewLimit={5} />
      <CustomFabricCTA />
    </main>
  );
}
