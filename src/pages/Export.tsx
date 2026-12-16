import { PageHeader } from '../components/PageHeader';
import { ExportSection } from '../components/sections/ExportSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';
import { useSeo } from '../hooks/useSeo';

export function Export() {
  useSeo({
    title: 'Export & Logistics',
    description:
      'Domestic supply, international inquiry support, sample dispatch, bulk production, packaging and logistics coordination.',
  });

  return (
    <main>
      <PageHeader
        eyebrow="Export & Logistics"
        title="Coordinated dispatch, domestic and overseas"
        description="Samples, bulk dispatch and documentation coordinated with your team and your nominated forwarder. Terms confirmed per order."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Export & Logistics' }]}
      />

      <ExportSection />
      <FaqSection previewLimit={5} />
      <ContactSection />
    </main>
  );
}
