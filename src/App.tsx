import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { InquiryProvider } from './contexts/InquiryContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ScrollProgressCircle } from './components/ScrollProgressCircle';
import { InquiryModal } from './components/InquiryModal';
import { PageLoader } from './components/PageLoader';
import { Home } from './pages/Home';

const Products = lazy(() => import('./pages/Products').then((m) => ({ default: m.Products })));
const ProductDetail = lazy(() => import('./pages/ProductDetail').then((m) => ({ default: m.ProductDetail })));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage').then((m) => ({ default: m.CategoriesPage })));
const CategoryDetail = lazy(() => import('./pages/CategoryDetail').then((m) => ({ default: m.CategoryDetail })));
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Manufacturing = lazy(() => import('./pages/Manufacturing').then((m) => ({ default: m.Manufacturing })));
const Quality = lazy(() => import('./pages/Quality').then((m) => ({ default: m.Quality })));
const Export = lazy(() => import('./pages/Export').then((m) => ({ default: m.Export })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));
const Faq = lazy(() => import('./pages/Faq').then((m) => ({ default: m.Faq })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  if (reduce) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gold"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-[#1d1d1d] text-sm font-medium text-white/60">
      Loading page...
    </div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: reduce ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : -6 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductDetail />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/:slug" element={<CategoryDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/manufacturing" element={<Manufacturing />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/export" element={<Export />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </motion.div>
    </AnimatePresence>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <InquiryProvider>
        <div className="min-h-screen w-full bg-[#1d1d1d] text-white">
          <ScrollProgressBar />
          <PageLoader />
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#111]"
          >
            Skip to content
          </a>
          <Navbar />
          <ScrollToTop />
          <div id="content">
            <AnimatedRoutes />
          </div>
          <Footer />
          <ScrollProgressCircle />
          <WhatsAppButton />
          <InquiryModal />
        </div>
      </InquiryProvider>
    </BrowserRouter>
  );
}
