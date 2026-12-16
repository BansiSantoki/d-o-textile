import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const letters = ['R', 'A', 'I', 'S', 'H', 'A'];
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
          <div className="flex items-center gap-3 sm:gap-5">
            {letters.map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                initial={{ opacity: 0.25, y: 8 }}
                animate={{ opacity: [0.25, 1, 0.45], y: 0 }}
                transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.05 }}
                className="font-display text-lg font-semibold uppercase tracking-[0.25em] text-white sm:text-2xl"
              >
                {char}
              </motion.span>
            ))}
          </div>
          <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold">
            Elegance in Every Weave
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
