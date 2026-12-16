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
      <ExportSection topOffset />
      <FaqSection previewLimit={5} />
      <ContactSection />
    </main>
  );
}
