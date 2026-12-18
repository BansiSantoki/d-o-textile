import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { site } from '../data/site';

const LOADER_EVENT = 'maravelle:page-transition';

export function triggerPageLoader() {
  window.dispatchEvent(new Event(LOADER_EVENT));
}

/**
 * SomTexFab-style full-screen preloader with spaced brand lettering & smooth upward veil lift.
 * Triggers on initial load, route changes, and navigation button clicks.
 */
export function PageLoader() {
  const reduce = useReducedMotion();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(!reduce);
  const [pulse, setPulse] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const onTrigger = () => {
      if (!reduce) setPulse((n) => n + 1);
    };
    window.addEventListener(LOADER_EVENT, onTrigger);
    return () => window.removeEventListener(LOADER_EVENT, onTrigger);
  }, [reduce]);

  useEffect(() => {
    if (reduce) {
      setVisible(false);
      return;
    }

    setVisible(true);
    const duration = isFirstRender.current ? 850 : 620;
    isFirstRender.current = false;

    const timer = window.setTimeout(() => setVisible(false), duration);
    return () => window.clearTimeout(timer);
  }, [pathname, pulse, reduce]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="page-loader"
          className="pointer-events-none fixed inset-0 z-[70] flex flex-col items-center justify-center bg-[#111111]"
          initial={{ y: '0%', opacity: 1 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: '-100%', opacity: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center px-6"
          >
            <img
              src="/images/raisha-logo-dark.png"
              alt={`${site.name} logo`}
              className="h-28 w-auto object-contain sm:h-36"
            />
            <div className="gold-shimmer-line mt-6 h-[2px] w-32 rounded-full sm:w-40" aria-hidden="true" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
