import { PageHeader } from '../components/PageHeader';
import { CategoryCard } from '../components/CategoryCard';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { ApplicationsSection } from '../components/sections/ApplicationsSection';
import { categories } from '../data/categories';
import { useSeo } from '../hooks/useSeo';

export function CategoriesPage() {
  useSeo({
    title: 'Fabric Categories',
    description:
      'Cotton, greige polyester, blended, printed, specialty and custom developed fabrics — explore our B2B manufacturing range.',
  });

  return (
    <main>
      <PageHeader
        eyebrow="Fabric Range"
        title="Explore Our Fabric Categories"
        description="Six working categories covering our regular production, plus custom development for buyers arriving with a brief rather than a fabric."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Categories' }]}
      />

      <section className="som-lines bg-[#1d1d1d] py-16 text-white sm:py-20" aria-label="Fabric categories">
        <div className="mx-auto max-w-shell px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, i) => (
              <CategoryCard key={category.id} category={category} index={i} />
            ))}
          </div>
        </div>
      </section>

      <ApplicationsSection />
      <CustomFabricCTA />
    </main>
  );
}
