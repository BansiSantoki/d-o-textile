import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { DownloadIcon, ExternalLinkIcon, FileTextIcon } from 'lucide-react';
import { pdfCatalogues } from '../data/catalogues';
import { SectionHeading } from './SectionHeading';
import { EASE } from '../utils/motion';

/**
 * Surfaces all 18 PDF swatch & fabric catalogues from public/pdf/products/
 * so buyers can view any catalogue in a new tab or download it directly.
 */
export function PdfCatalogueLibrary() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-white/10 bg-[#161616] py-12 sm:py-16" aria-labelledby="catalogue-library-heading">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="Digital Swatch Library"
          title={<span id="catalogue-library-heading">Fabric PDF Catalogues</span>}
          description="Browse and download all mill fabric catalogues directly. Open any catalogue in a new tab for preview or save the PDF for offline specification review."
        />

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pdfCatalogues.map((item, i) => {
            const safeUrl = encodeURI(item.path);
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: reduce ? 0 : 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, ease: EASE, delay: Math.min(i, 8) * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1d1d1d] p-5 transition-all duration-300 hover:border-gold/60 hover:shadow-card"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-gold/10 text-gold-light">
                      <FileTextIcon className="h-4 w-4" />
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#161616] px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-white/75">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl text-white">{item.title}</h3>
                  {item.productSlug && item.productName ? (
                    <p className="mt-1 text-xs text-[#bbbbbb]">
                      Linked fabric:{' '}
                      <Link
                        to={`/products/${item.productSlug}`}
                        className="font-semibold text-gold-light underline underline-offset-4 hover:text-white"
                      >
                        {item.productName}
                      </Link>
                    </p>
                  ) : (
                    <p className="mt-1 text-xs text-white/60">Mill swatch &amp; reference catalogue ({item.fileName})</p>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-white/10 pt-4">
                  <a
                    href={safeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#111]"
                  >
                    <ExternalLinkIcon className="h-3.5 w-3.5" />
                    View Catalogue
                  </a>
                  <a
                    href={safeUrl}
                    download={item.fileName}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold px-3.5 py-2 text-xs font-semibold text-[#111] transition-colors duration-300 hover:bg-gold-light"
                  >
                    <DownloadIcon className="h-3.5 w-3.5" />
                    Download PDF
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
