import type { Category } from '../types';

/**
 * FABRIC CATEGORIES — editable placeholder content.
 * Replace images and copy with the mill's own photography and range.
 */
export const categories: Category[] = [
{
  id: 'cotton',
  number: '01',
  slug: 'cotton-fabrics',
  name: 'Cotton Fabrics',
  tagline: 'Natural · Breathable',
  description:
  'Woven cotton constructions developed for apparel and home textile programmes, with consistent hand-feel across repeat orders.',
  image: '/toWEBP/product-11.webp'

},
{
  id: 'greige',
  number: '02',
  slug: 'greige-polyester',
  name: 'Greige / Greig Polyester Fabrics',
  tagline: 'Unfinished · Ready to process',
  description:
  'Loom-state polyester fabrics supplied in bulk for downstream dyeing, printing and finishing partners.',
  image: '/toWEBP/product-12.webp'

},
{
  id: 'blended',
  number: '03',
  slug: 'blended-fabrics',
  name: 'Blended Fabrics',
  tagline: 'Balanced · Durable',
  description:
  'Poly-cotton and blended constructions balancing durability, drape and cost for uniform and workwear programmes.',
  image: '/toWEBP/product-13.webp'

},
{
  id: 'printed',
  number: '04',
  slug: 'printed-fabrics',
  name: 'Printed Fabrics',
  tagline: 'Pattern · Repeat accuracy',
  description:
  'Printed programmes with attention to registration, repeat accuracy and colour consistency across production lots.',
  image: '/toWEBP/product-14.webp'

},
{
  id: 'custom',
  number: '05',
  slug: 'custom-development',
  name: 'Custom Fabric Development',
  tagline: 'Developed to your spec',
  description:
  'Share GSM, width, composition, weave and finish requirements — our team develops the construction with you.',
  image: '/toWEBP/product-15.webp'

},
{
  id: 'specialty',
  number: '06',
  slug: 'specialty-fabrics',
  name: 'Specialty / Other Fabrics',
  tagline: 'Technical · Textured',
  description:
  'Dobby, textured and application-specific constructions produced against confirmed buyer requirements.',
  image: '/toWEBP/product-16.webp'

}];


export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);