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
      <QualitySection topOffset />
      <WhyChooseUs />
      <FaqSection previewLimit={5} />
      <CustomFabricCTA />
    </main>
  );
}
