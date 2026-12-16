import { Hero } from '../components/sections/Hero';
import { MarqueeBand } from '../components/MarqueeBand';
import { StatsSection } from '../components/sections/StatsSection';
import { CategoriesSection } from '../components/sections/CategoriesSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ManufacturingTimeline } from '../components/sections/ManufacturingTimeline';
import { QualitySection } from '../components/sections/QualitySection';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { ApplicationsSection } from '../components/sections/ApplicationsSection';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { ExportSection } from '../components/sections/ExportSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';
import { categories } from '../data/categories';
import { trustBadges } from '../data/content';
import { useSeo } from '../hooks/useSeo';

export function Home() {
  useSeo();

  return (
    <main>
      <Hero />
      <MarqueeBand items={categories.map((c) => c.name)} />
      <AboutSection />
      <MarqueeBand items={trustBadges} variant="accent" />
      <CategoriesSection />
      <ManufacturingTimeline />
      <StatsSection />
      <QualitySection />
      <ApplicationsSection />
      <WhyChooseUs />
      <CustomFabricCTA />
      <ExportSection />
      <FaqSection previewLimit={5} />
      <ContactSection />
    </main>
  );
}
