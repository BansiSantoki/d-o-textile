export interface PdfCatalogueItem {
  id: string;
  title: string;
  fileName: string;
  path: string;
  productSlug?: string;
  productName?: string;
  category?: string;
}

/**
 * Complete registry of all 18 original PDF catalogues stored in public/pdf/products/.
 * Preserves exact original filenames so every asset link resolves cleanly.
 */
export const pdfCatalogues: PdfCatalogueItem[] = [
  {
    id: 'pdf-pure-satin',
    title: 'Pure Satin',
    fileName: 'Pure Satin.pdf',
    path: '/pdf/products/Pure Satin.pdf',
    productSlug: 'cotton-poplin-woven',
    productName: 'Cotton Poplin Woven',
    category: 'Cotton Fabrics',
  },
  {
    id: 'pdf-opera',
    title: 'Opera',
    fileName: 'Opera.pdf',
    path: '/pdf/products/Opera.pdf',
    productSlug: 'cotton-canvas-medium',
    productName: 'Cotton Canvas Medium',
    category: 'Cotton Fabrics',
  },
  {
    id: 'pdf-wari-gold',
    title: 'Wari Gold',
    fileName: 'Wari Gold.pdf',
    path: '/pdf/products/Wari Gold.pdf',
    productSlug: 'cotton-shirting-fine',
    productName: 'Cotton Shirting — Fine Count',
    category: 'Cotton Fabrics',
  },
  {
    id: 'pdf-rt-3016',
    title: 'R.T - 3016',
    fileName: 'R.T - 3016.pdf',
    path: '/pdf/products/R.T - 3016.pdf',
    productSlug: 'greige-polyester-plain',
    productName: 'Greige Polyester Plain',
    category: 'Greige / Greig Polyester Fabrics',
  },
  {
    id: 'pdf-wari-twill',
    title: 'Wari Twill',
    fileName: 'Wari Twill.pdf',
    path: '/pdf/products/Wari Twill.pdf',
    productSlug: 'greige-polyester-twill',
    productName: 'Greige Polyester Twill',
    category: 'Greige / Greig Polyester Fabrics',
  },
  {
    id: 'pdf-gabana-twill',
    title: 'Gabana Twill',
    fileName: 'Gabana twill.pdf',
    path: '/pdf/products/Gabana twill.pdf',
    productSlug: 'poly-cotton-uniform-twill',
    productName: 'Poly-Cotton Uniform Twill',
    category: 'Blended Fabrics',
  },
  {
    id: 'pdf-gold-satin',
    title: 'Gold Satin',
    fileName: 'Gold Satin.pdf',
    path: '/pdf/products/Gold Satin.pdf',
    productSlug: 'poly-viscose-suiting',
    productName: 'Poly-Viscose Suiting',
    category: 'Blended Fabrics',
  },
  {
    id: 'pdf-banarasi-jari',
    title: 'Banarasi Jari',
    fileName: 'Banarasi jari.pdf',
    path: '/pdf/products/Banarasi jari.pdf',
    productSlug: 'printed-cotton-geometric',
    productName: 'Printed Cotton — Geometric',
    category: 'Printed Fabrics',
  },
  {
    id: 'pdf-zebra-mono',
    title: 'Zebra Mono',
    fileName: 'Zebra Mono.pdf',
    path: '/pdf/products/Zebra Mono.pdf',
    productSlug: 'printed-poly-blend-allover',
    productName: 'Printed Poly-Blend — All Over',
    category: 'Printed Fabrics',
  },
  {
    id: 'pdf-sufi',
    title: 'Sufi',
    fileName: 'Sufi.pdf',
    path: '/pdf/products/Sufi.pdf',
    productSlug: 'custom-developed-construction',
    productName: 'Custom Developed Construction',
    category: 'Custom Fabric Development',
  },
  {
    id: 'pdf-mossco-2',
    title: 'Mossco - 2',
    fileName: 'Mossco - 2.pdf',
    path: '/pdf/products/Mossco - 2.pdf',
    productSlug: 'dobby-textured-weave',
    productName: 'Dobby Textured Weave',
    category: 'Specialty / Other Fabrics',
  },
  {
    id: 'pdf-twill-checks',
    title: 'Twill Checks',
    fileName: 'Twill checks.pdf',
    path: '/pdf/products/Twill checks.pdf',
    productSlug: 'industrial-utility-fabric',
    productName: 'Industrial Utility Fabric',
    category: 'Specialty / Other Fabrics',
  },
  {
    id: 'pdf-mull-shiffon',
    title: 'Mull Shiffon',
    fileName: 'Mull shiffon.pdf',
    path: '/pdf/products/Mull shiffon.pdf',
    category: 'Mill Swatch Catalogue',
  },
  {
    id: 'pdf-opera-2',
    title: 'Opera - 2',
    fileName: 'Opera - 2.pdf',
    path: '/pdf/products/Opera - 2.pdf',
    category: 'Mill Swatch Catalogue',
  },
  {
    id: 'pdf-opera-3',
    title: 'Opera - 3',
    fileName: 'Opera - 3.pdf',
    path: '/pdf/products/Opera - 3.pdf',
    category: 'Mill Swatch Catalogue',
  },
  {
    id: 'pdf-pure-gold-1',
    title: 'Pure Gold - 1',
    fileName: 'Pure Gold - 1.pdf',
    path: '/pdf/products/Pure Gold - 1.pdf',
    category: 'Mill Swatch Catalogue',
  },
  {
    id: 'pdf-pure-gold-2',
    title: 'Pure Gold - 2',
    fileName: 'Pure Gold - 2.pdf',
    path: '/pdf/products/Pure Gold - 2.pdf',
    category: 'Mill Swatch Catalogue',
  },
  {
    id: 'pdf-zebra-kasab',
    title: 'Zebra Kasab',
    fileName: 'Zebra Kasab .pdf',
    path: '/pdf/products/Zebra Kasab .pdf',
    category: 'Mill Swatch Catalogue',
  },
];
