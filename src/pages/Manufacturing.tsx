import { PageHeader } from '../components/PageHeader';
import { ManufacturingTimeline } from '../components/sections/ManufacturingTimeline';
import { QualitySection } from '../components/sections/QualitySection';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { useSeo } from '../hooks/useSeo';

export function Manufacturing() {
  useSeo({
    title: 'Manufacturing',
    description:
      'Our manufacturing journey — raw material selection, preparation, weaving, inspection, finishing, packing and dispatch.',
  });

  return (
    <main>
      <PageHeader
        eyebrow="Manufacturing"
        title="From raw material to dispatch"
        description="Six controlled stages, each checked against the approved specification before the fabric moves forward."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Manufacturing' }]}
      />

      <ManufacturingTimeline />
      <QualitySection />
      <CustomFabricCTA />
    </main>
  );
}
