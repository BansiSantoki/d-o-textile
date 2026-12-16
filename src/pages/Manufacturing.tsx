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
      <ManufacturingTimeline topOffset />
      <QualitySection />
      <CustomFabricCTA />
    </main>
  );
}
