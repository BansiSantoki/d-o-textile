import { ProductShowcaseSlider } from '../components/ProductShowcaseSlider';
import { PdfCatalogueLibrary } from '../components/PdfCatalogueLibrary';
import { CustomFabricCTA } from '../components/sections/CustomFabricCTA';
import { products } from '../data/products';
import { useSeo } from '../hooks/useSeo';

export function Products() {
  useSeo({
    title: 'Fabric Catalogue',
    description:
      'Browse our woven fabric range — cotton, greige polyester, blended, printed, specialty and custom developed constructions. Send an inquiry on WhatsApp.',
  });

  return (
    <main>
      {/* SomTexFab-Style Curved Interactive Product Showcase Slider */}
      <ProductShowcaseSlider items={products} />
      <PdfCatalogueLibrary />
      <CustomFabricCTA />
    </main>
  );
}
