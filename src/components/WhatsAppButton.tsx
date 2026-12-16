import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { WhatsAppIcon } from './WhatsAppIcon';
import { generalMessage, whatsappUrl } from '../utils/whatsapp';

/** Floating WhatsApp inquiry button, bottom-right on every page. */
export function WhatsAppButton() {
  const [hovered, setHovered] = useState(false);
  const reduce = useReducedMotion();

  return (
    <div className="fixed bottom-5 right-4 z-40 flex items-center gap-3 sm:bottom-7 sm:right-7">
      <AnimatePresence>
        {hovered && (
          <motion.span
            key="tooltip"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 8 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="hidden rounded-full border border-gold/30 bg-navy px-4 py-2 text-xs font-medium text-ivory shadow-lift sm:block"
            role="tooltip"
          >
            Chat with us on WhatsApp
          </motion.span>
        )}
      </AnimatePresence>

      <motion.a
        href={whatsappUrl(generalMessage())}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#1FA855] text-white shadow-lift transition-colors duration-300 hover:bg-[#188a45]"
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      >
        {!reduce && (
          <motion.span
            className="absolute inset-0 rounded-full bg-[#1FA855]"
            animate={{ scale: [1, 1.35], opacity: [0.35, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut' }}
            aria-hidden="true"
          />
        )}
        <WhatsAppIcon className="relative h-7 w-7" />
      </motion.a>
    </div>
  );
}
