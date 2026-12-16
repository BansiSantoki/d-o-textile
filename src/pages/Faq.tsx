import { PageHeader } from '../components/PageHeader';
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
      <PageHeader
        eyebrow="Buyer FAQ"
        title="Frequently Asked Questions"
        description="Clear answers on fabric specifications, sampling, customisation, MOQs, bulk production and international inquiry support."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'FAQ' }]}
      />

      <FaqSection />
      <CustomFabricCTA />
      <ContactSection />
    </main>
  );
}
