import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  DownloadIcon,
  ExternalLinkIcon,
  FileDownIcon,
  FileTextIcon,
  PackageIcon,
  XIcon,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { ProductGallery } from '../components/ProductGallery';
import { ProductCard } from '../components/ProductCard';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { getProduct, products } from '../data/products';
import { useInquiry } from '../contexts/InquiryContext';
import { productMessage, quotationMessage, sampleMessage, whatsappUrl } from '../utils/whatsapp';
import { useSeo } from '../hooks/useSeo';
import { EASE } from '../utils/motion';

type PdfRequestValues = {
  fullName: string;
  mobile: string;
  email: string;
};

const EMPTY_PDF_REQUEST: PdfRequestValues = {
  fullName: '',
  mobile: '',
  email: '',
};

export function ProductDetail() {
  const { slug = '' } = useParams();
  const product = getProduct(slug);
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();
  const [isPdfRequestOpen, setIsPdfRequestOpen] = useState(false);
  const [pdfRequest, setPdfRequest] = useState<PdfRequestValues>(EMPTY_PDF_REQUEST);
  const [pdfRequestTouched, setPdfRequestTouched] = useState(false);
  const [pdfState, setPdfState] = useState<'idle' | 'preparing' | 'downloaded'>('idle');
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  useSeo({
    title: product ? product.name : 'Fabric not found',
    description: product ? product.description : 'The fabric you are looking for is not in our catalogue.',
    image: product?.image,
  });

  if (!product) {
    return (
      <main>
        <PageHeader
          eyebrow="Not Found"
          title="This fabric isn’t in our catalogue"
          description="It may have been renamed or removed. Browse the full range, or send us your specification directly."
          crumbs={[{ label: 'Home', to: '/' }, { label: 'Products', to: '/products' }, { label: 'Not found' }]}
        />

        <div className="mx-auto max-w-shell px-5 py-16 sm:px-8">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-light">
            <ArrowLeftIcon className="h-4 w-4" />
            Back to catalogue
          </Link>
        </div>
      </main>
    );
  }

  const specs: Array<[string, string]> = [
    ['Category', product.category],
    ['Composition', product.composition],
    ['GSM', product.gsm],
    ['Width', product.width],
    ['Weave', product.weave],
    ['Finish', product.finish],
    ['Application', product.application],
    ['MOQ', product.moq],
    ['Available Colours', product.colors],
    ['Customisation', product.customisation],
  ];

  const related = products.filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id).slice(0, 3);
  const hasProductPdf = Boolean(product.pdf);
  const encodedPdfUrl = product.pdf ? encodeURI(product.pdf) : '';

  const openPdfRequest = () => {
    if (!product.pdf) return;
    setPdfRequest(EMPTY_PDF_REQUEST);
    setPdfRequestTouched(false);
    setIsPdfRequestOpen(true);
  };

  const closePdfRequest = () => setIsPdfRequestOpen(false);

  const handleDownloadPdf = () => {
    if (!product.pdf || pdfState !== 'idle') return;
    setPdfState('preparing');

    window.setTimeout(() => {
      const link = document.createElement('a');
      link.href = encodedPdfUrl;
      link.download = `${product.slug}.pdf`;
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();

      setPdfState('downloaded');

      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }

      resetTimerRef.current = window.setTimeout(() => {
        setPdfState('idle');
        resetTimerRef.current = null;
      }, 1500);
    }, 120);
  };

  const submitPdfRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setPdfRequestTouched(true);

    if (!pdfRequest.fullName.trim() || !pdfRequest.mobile.trim() || !pdfRequest.email.trim() || !product.pdf) {
      return;
    }

    closePdfRequest();
    window.setTimeout(() => {
      handleDownloadPdf();
    }, 150);
  };

  const showPdfError = (key: keyof PdfRequestValues) => pdfRequestTouched && pdfRequest[key].trim() === '';

  const pdfButtonLabel =
    pdfState === 'preparing' ? 'Preparing PDF...' : pdfState === 'downloaded' ? 'PDF Downloaded' : 'Download Product PDF';

  return (
    <main>
      <PageHeader
        eyebrow={product.category}
        title={product.name}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Products', to: '/products' },
          { label: product.category, to: `/categories/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <section className="bg-[#1d1d1d] py-14 text-white sm:py-20" aria-label="Fabric details">
        <div className="mx-auto grid max-w-shell grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <ProductGallery images={product.gallery} alt={product.name} />
          </motion.div>

          <motion.div
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: reduce ? 0 : 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
              }}
            >
              <p className="label-micro text-gold-light">{product.category}</p>
              <h2 className="font-display mt-3 text-[2rem] leading-tight text-white sm:text-[2.6rem]">{product.name}</h2>
            </motion.div>

            <motion.dl
              className="mt-8 divide-y divide-white/10 border-y border-white/10"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: 0.22 } } }}
            >
              {specs.map(([label, value]) => (
                <motion.div
                  key={label}
                  variants={{
                    hidden: { opacity: 0, y: reduce ? 0 : 8 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
                  }}
                  className="grid grid-cols-[7.5rem_1fr] gap-3 py-3.5 text-[0.88rem] sm:grid-cols-[11rem_1fr] sm:gap-4"
                >
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/50">{label}</dt>
                  <dd className={`min-w-0 break-words font-medium ${value === 'To be confirmed' ? 'italic text-white/50' : 'text-white'}`}>
                    {value}
                  </dd>
                </motion.div>
              ))}
            </motion.dl>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: reduce ? 0 : 14 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE, delay: 0.35 } },
              }}
              className="mt-8 rounded-2xl border border-white/15 bg-[#161616] p-6 shadow-card"
            >
              <h3 className="font-display text-2xl leading-tight text-white">Interested in this fabric?</h3>
              <p className="mt-2 text-[0.87rem] leading-relaxed text-[#bbbbbb]">
                Tell us your quantity and specification — we’ll confirm availability, arrange a sample and quote.
              </p>

              <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <a
                  href={whatsappUrl(productMessage(product))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1FA855] px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#188a45] hover:shadow-card"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Inquiry
                </a>

                <a
                  href={whatsappUrl(sampleMessage(product))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-gold"
                >
                  <PackageIcon className="h-4 w-4 text-gold-light" />
                  Request Sample
                </a>

                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      product: product.name,
                      category: product.category,
                      gsm: product.gsm,
                      width: product.width,
                    })
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-[#111] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
                >
                  <FileTextIcon className="h-4 w-4" />
                  Request Quotation
                </button>

                {hasProductPdf ? (
                  <a
                    href={encodedPdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold/60 bg-gold/10 px-5 py-3 text-sm font-semibold text-gold-light transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-[#111]"
                  >
                    <ExternalLinkIcon className="h-4 w-4" />
                    View Catalogue
                  </a>
                ) : null}
              </div>

              {hasProductPdf ? (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={openPdfRequest}
                    disabled={pdfState !== 'idle'}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-[#1d1d1d] px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-gold disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    <FileDownIcon className="h-4 w-4 text-gold-light transition-transform duration-300 group-hover:translate-y-0.5" />
                    {pdfButtonLabel}
                  </button>
                </div>
              ) : (
                <p className="mt-3 rounded-xl border border-dashed border-white/20 bg-[#1d1d1d] px-4 py-3 text-xs text-white/60">
                  Product PDF is currently unavailable. Please contact us on WhatsApp.
                </p>
              )}

              <a
                href={whatsappUrl(quotationMessage(product))}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block text-xs font-semibold text-white/65 underline underline-offset-4 transition-colors duration-300 hover:text-gold-light"
              >
                Or send the quotation request straight to WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-white/10 bg-[#161616] py-16 text-white sm:py-20" aria-labelledby="related-heading">
          <div className="mx-auto max-w-shell px-5 sm:px-8">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
              <h2 id="related-heading" className="font-display text-[1.85rem] leading-tight text-white sm:text-[2.3rem]">
                More in {product.category}
              </h2>
              <Link
                to={`/categories/${product.categorySlug}`}
                className="group inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-white transition-colors duration-300 hover:text-gold-light"
              >
                View category
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {isPdfRequestOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pdf-request-title"
        >
          <button
            type="button"
            aria-label="Close PDF request form"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            onClick={closePdfRequest}
          />

          <motion.div
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.98, y: reduce ? 0 : 10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-t-2xl border border-white/15 bg-[#161616] text-white shadow-lift sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 bg-[#111] px-6 py-5 sm:rounded-t-2xl">
              <div>
                <p className="label-micro text-gold-light">PDF Catalogue Download</p>
                <h2 id="pdf-request-title" className="font-display mt-1.5 text-2xl leading-tight text-white">
                  Enter your details to download
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                  Please share your full name, mobile number, and email address before we prepare the PDF.
                </p>
              </div>
              <button
                type="button"
                onClick={closePdfRequest}
                aria-label="Close"
                className="rounded-full border border-white/20 p-2 text-white transition-colors duration-200 hover:border-gold hover:bg-white/10"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={submitPdfRequest} className="px-6 py-6">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label
                    className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/70"
                    htmlFor="pdf-full-name"
                  >
                    Full Name *
                  </label>
                  <input
                    id="pdf-full-name"
                    value={pdfRequest.fullName}
                    onChange={(e) => setPdfRequest((prev) => ({ ...prev, fullName: e.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-[#1d1d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                    aria-invalid={showPdfError('fullName')}
                  />
                  {showPdfError('fullName') && <p className="mt-1 text-xs text-gold-light">Please enter your full name.</p>}
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/70"
                    htmlFor="pdf-mobile"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="pdf-mobile"
                    type="tel"
                    value={pdfRequest.mobile}
                    onChange={(e) => setPdfRequest((prev) => ({ ...prev, mobile: e.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-[#1d1d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                    aria-invalid={showPdfError('mobile')}
                  />
                  {showPdfError('mobile') && (
                    <p className="mt-1 text-xs text-gold-light">Please enter your mobile number.</p>
                  )}
                </div>

                <div>
                  <label
                    className="mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/70"
                    htmlFor="pdf-email"
                  >
                    Email Address *
                  </label>
                  <input
                    id="pdf-email"
                    type="email"
                    value={pdfRequest.email}
                    onChange={(e) => setPdfRequest((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full rounded-lg border border-white/15 bg-[#1d1d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-gold focus:outline-none"
                    aria-invalid={showPdfError('email')}
                  />
                  {showPdfError('email') && (
                    <p className="mt-1 text-xs text-gold-light">Please enter your email address.</p>
                  )}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-white/60">
                <DownloadIcon className="h-3.5 w-3.5" />
                We use this only to prepare the PDF download request.
              </div>

              <button
                type="submit"
                className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-[#111] shadow-card transition-all duration-300 hover:bg-gold-light hover:shadow-gold"
              >
                <DownloadIcon className="h-4 w-4" />
                Download PDF
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </main>
  );
}
