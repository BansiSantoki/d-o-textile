import { FaqSection } from '../components/sections/FaqSection';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { ContactSection } from '../components/sections/ContactSection';
import { useSeo } from '../hooks/useSeo';

export function Faq() {
  useSeo({
    title: 'Frequently Asked Questions',
    description:
      'Answers to common buyer questions about our fabrics, samples, custom development, MOQ, bulk supply and international inquiries.',
  });

  return (
    <main>
      <FaqSection topOffset />
      <CustomFabricCTA />
      <ContactSection />
    </main>
  );
}
