import type { Product } from '../types';

/**
 * PRODUCT CATALOGUE — EDITABLE PLACEHOLDER DATA.
 * ------------------------------------------------------------------
 * Every specification below is a placeholder. Replace GSM, width,
 * composition, weave, finish, MOQ and imagery with the mill's actual
 * production data. Images are referenced only from this file.
 */

const IMG = {
  cotton: "/toWEBP/product-01.webp",
  home: "/toWEBP/product-02.webp",
  greige: "/toWEBP/product-03.webp",
  specialty: "/toWEBP/product-04.webp",
  workwear: "/toWEBP/product-05.webp",
  blended: "/toWEBP/product-06.webp",
  printed: "/toWEBP/product-07.webp",
  shirting: "/toWEBP/product-08.webp",
  custom: "/toWEBP/product-09.webp",
  mill: "/toWEBP/product-10.webp",
  alt11: "/toWEBP/product-11.webp",
  alt12: "/toWEBP/product-12.webp",
  alt13: "/toWEBP/product-13.webp",
  alt14: "/toWEBP/product-14.webp",
  alt15: "/toWEBP/product-15.webp",
  alt16: "/toWEBP/product-16.webp",
  alt17: "/toWEBP/product-17.webp",
  alt18: "/toWEBP/product-18.webp",
  alt19: "/toWEBP/product-19.webp"
};

const PLACEHOLDER = 'To be confirmed';

export const products: Product[] = [
{
  id: 'cotton-01',
  slug: 'cotton-poplin-woven',
  name: 'Cotton Poplin Woven',
  category: 'Cotton Fabrics',
  categorySlug: 'cotton-fabrics',
  image: IMG.cotton,
  gallery: [IMG.cotton, IMG.alt11, IMG.alt12],
  pdf: '/pdf/products/Pure Satin.pdf',
  gsm: '110 – 140 GSM',
  width: '58" / 60"',
  composition: '100% Cotton',
  weave: 'Plain / Poplin',
  finish: 'Soft finish',
  application: 'Shirting, apparel, uniforms',
  moq: 'On request',
  colors: 'Greige, RFD, dyed to shade',
  customisation: 'GSM, width, shade and finish adjustable',
  description:
  'A clean plain-weave cotton with a smooth surface and even hand-feel, developed for shirting and light apparel programmes that require consistent repeat production.'
},
{
  id: 'cotton-02',
  slug: 'cotton-canvas-medium',
  name: 'Cotton Canvas Medium',
  category: 'Cotton Fabrics',
  categorySlug: 'cotton-fabrics',
  image: IMG.home,
  gallery: [IMG.home, IMG.alt13, IMG.alt14],
  pdf: '/pdf/products/Opera.pdf',
  gsm: '180 – 240 GSM',
  width: '58" / 63"',
  composition: '100% Cotton',
  weave: 'Plain canvas',
  finish: 'Natural / peached (optional)',
  application: 'Home textiles, bags, upholstery',
  moq: 'On request',
  colors: 'Natural, dyed to shade',
  customisation: 'Weight, width and finish developed to requirement',
  description:
  'A firm, structured cotton canvas suited to home textile and utility applications where body and abrasion performance matter.'
},
{
  id: 'greige-01',
  slug: 'greige-polyester-plain',
  name: 'Greige Polyester Plain',
  category: 'Greige / Greig Polyester Fabrics',
  categorySlug: 'greige-polyester',
  image: IMG.greige,
  gallery: [IMG.greige, IMG.alt15, IMG.alt16],
  pdf: '/pdf/products/R.T - 3016.pdf',
  gsm: '60 – 110 GSM',
  width: '58" / 60"',
  composition: '100% Polyester',
  weave: 'Plain',
  finish: 'Loom state (unfinished)',
  application: 'Dyeing, printing and finishing houses',
  moq: 'On request',
  colors: 'Greige only',
  customisation: 'Denier, reed–pick and width to requirement',
  description:
  'Loom-state polyester supplied in bulk to processing partners, produced to agreed reed–pick construction for predictable downstream results.'
},
{
  id: 'greige-02',
  slug: 'greige-polyester-twill',
  name: 'Greige Polyester Twill',
  category: 'Greige / Greig Polyester Fabrics',
  categorySlug: 'greige-polyester',
  image: IMG.specialty,
  gallery: [IMG.specialty, IMG.alt17, IMG.alt18],
  pdf: '/pdf/products/Wari Twill.pdf',
  gsm: '110 – 160 GSM',
  width: '58" / 60"',
  composition: '100% Polyester',
  weave: 'Twill',
  finish: 'Loom state (unfinished)',
  application: 'Bottomwear, uniform processing',
  moq: 'On request',
  colors: 'Greige only',
  customisation: 'Twill line, weight and width adjustable',
  description:
  'A diagonal twill greige construction with good drape and cover, supplied for downstream dyeing and finishing programmes.'
},
{
  id: 'blend-01',
  slug: 'poly-cotton-uniform-twill',
  name: 'Poly-Cotton Uniform Twill',
  category: 'Blended Fabrics',
  categorySlug: 'blended-fabrics',
  image: IMG.workwear,
  gallery: [IMG.workwear, IMG.alt19, IMG.alt11],
  pdf: '/pdf/products/Gabana twill.pdf',
  gsm: '190 – 240 GSM',
  width: '58" / 60"',
  composition: '65% Polyester / 35% Cotton',
  weave: 'Twill',
  finish: 'Easy-care finish',
  application: 'Uniforms, workwear, institutional',
  moq: 'On request',
  colors: 'Dyed to shade / shade card',
  customisation: 'Blend ratio, GSM and finish on request',
  description:
  'A hard-wearing blended twill built for uniform and workwear programmes that need repeat shade matching across seasons.'
},
{
  id: 'blend-02',
  slug: 'poly-viscose-suiting',
  name: 'Poly-Viscose Suiting',
  category: 'Blended Fabrics',
  categorySlug: 'blended-fabrics',
  image: IMG.blended,
  gallery: [IMG.blended, IMG.alt12, IMG.alt13],
  pdf: '/pdf/products/Gold Satin.pdf',
  gsm: '150 – 200 GSM',
  width: '58"',
  composition: 'Polyester / Viscose blend',
  weave: 'Plain / Dobby',
  finish: 'Mill finish',
  application: 'Formal apparel, uniforms',
  moq: 'On request',
  colors: 'Dyed to shade',
  customisation: 'Blend, weight and surface effect developed on request',
  description:
  'A smooth blended suiting with a controlled drape, developed for formal apparel and corporate uniform requirements.'
},
{
  id: 'print-01',
  slug: 'printed-cotton-geometric',
  name: 'Printed Cotton — Geometric',
  category: 'Printed Fabrics',
  categorySlug: 'printed-fabrics',
  image: IMG.printed,
  gallery: [IMG.printed, IMG.alt14, IMG.alt15],
  pdf: '/pdf/products/Banarasi jari.pdf',
  gsm: '110 – 150 GSM',
  width: '58"',
  composition: '100% Cotton base',
  weave: 'Plain',
  finish: 'Printed and finished',
  application: 'Apparel, home textiles',
  moq: 'On request',
  colors: 'Buyer artwork or in-house designs',
  customisation: 'Design, repeat size and colourway to requirement',
  description:
  'Printed cotton produced with attention to repeat accuracy and colour consistency, suitable for apparel and soft home textile programmes.'
},
{
  id: 'print-02',
  slug: 'printed-poly-blend-allover',
  name: 'Printed Poly-Blend — All Over',
  category: 'Printed Fabrics',
  categorySlug: 'printed-fabrics',
  image: IMG.shirting,
  gallery: [IMG.shirting, IMG.alt16, IMG.alt17],
  pdf: '/pdf/products/Zebra Mono.pdf',
  gsm: '90 – 130 GSM',
  width: '58" / 60"',
  composition: 'Polyester blend base',
  weave: 'Plain',
  finish: 'Printed and finished',
  application: 'Fashion apparel, linings',
  moq: 'On request',
  colors: 'Buyer artwork or in-house designs',
  customisation: 'Base fabric, print technique and colourway on request',
  description:
  'An all-over printed blend base with a light hand, developed for fashion and volume apparel programmes.'
},
{
  id: 'custom-01',
  slug: 'custom-developed-construction',
  name: 'Custom Developed Construction',
  category: 'Custom Fabric Development',
  categorySlug: 'custom-development',
  image: IMG.custom,
  gallery: [IMG.custom, IMG.alt18, IMG.alt19],
  pdf: '/pdf/products/Sufi.pdf',
  gsm: 'As per requirement',
  width: 'As per requirement',
  composition: 'As per requirement',
  weave: 'As per requirement',
  finish: 'As per requirement',
  application: 'Buyer-defined',
  moq: 'Discussed at development stage',
  colors: 'Buyer shade reference',
  customisation: 'Full construction developed against your specification',
  description:
  'Share your target GSM, width, composition, weave, finish and end application — our development team works with you to arrive at the right construction and sampling plan.'
},
{
  id: 'specialty-01',
  slug: 'dobby-textured-weave',
  name: 'Dobby Textured Weave',
  category: 'Specialty / Other Fabrics',
  categorySlug: 'specialty-fabrics',
  image: IMG.specialty,
  gallery: [IMG.specialty, IMG.alt11, IMG.alt14],
  pdf: '/pdf/products/Mossco - 2.pdf',
  gsm: '140 – 200 GSM',
  width: '58"',
  composition: 'As per requirement',
  weave: 'Dobby / textured',
  finish: 'Mill finish',
  application: 'Apparel, upholstery, specialty end-use',
  moq: 'On request',
  colors: 'Dyed to shade',
  customisation: 'Dobby design and construction developed on request',
  description:
  'A textured dobby construction offering surface interest while retaining production consistency across bulk lots.'
},
{
  id: 'specialty-02',
  slug: 'industrial-utility-fabric',
  name: 'Industrial Utility Fabric',
  category: 'Specialty / Other Fabrics',
  categorySlug: 'specialty-fabrics',
  image: IMG.mill,
  gallery: [IMG.mill, IMG.alt12, IMG.alt15],
  pdf: '/pdf/products/Twill checks.pdf',
  gsm: PLACEHOLDER,
  width: PLACEHOLDER,
  composition: 'As per requirement',
  weave: 'As per requirement',
  finish: 'As per requirement',
  application: 'Industrial textiles',
  moq: 'On request',
  colors: 'As per requirement',
  customisation: 'Specification confirmed against end-use requirement',
  description:
  'Utility constructions produced against confirmed buyer specifications for industrial textile applications.'
},
{
  id: 'cotton-03',
  slug: 'cotton-shirting-fine',
  name: 'Cotton Shirting — Fine Count',
  category: 'Cotton Fabrics',
  categorySlug: 'cotton-fabrics',
  image: IMG.shirting,
  gallery: [IMG.shirting, IMG.alt13, IMG.alt16],
  pdf: '/pdf/products/Wari Gold.pdf',
  gsm: '100 – 125 GSM',
  width: '58"',
  composition: '100% Cotton',
  weave: 'Plain / Fine dobby',
  finish: 'Soft, calendered',
  application: 'Shirting, formal apparel',
  moq: 'On request',
  colors: 'White, RFD, dyed to shade',
  customisation: 'Count, GSM and finish adjustable',
  description:
  'A fine-count cotton shirting with a crisp surface and even construction, developed for formal shirting programmes.'
}];


export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productsByCategory = (categorySlug: string) =>
products.filter((p) => p.categorySlug === categorySlug);