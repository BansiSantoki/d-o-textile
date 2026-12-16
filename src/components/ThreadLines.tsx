import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface ThreadLinesProps {
  count?: number;
  className?: string;
  color?: string;
  vertical?: boolean;
}

/**
 * Subtle woven-thread decoration: thin warp/weft lines with champagne gold pulse.
 */
export function ThreadLines({
  count = 7,
  className = '',
  color = 'rgba(20,43,54,0.08)',
  vertical = false,
}: ThreadLinesProps) {
  const reduce = useReducedMotion();
  const lines = Array.from({ length: count });

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {lines.map((_, i) => {
        const offset = ((i + 1) / (count + 1)) * 100;
        const style: React.CSSProperties = vertical
          ? { left: `${offset}%`, top: 0, bottom: 0, width: '1px', backgroundColor: color }
          : { top: `${offset}%`, left: 0, right: 0, height: '1px', backgroundColor: color };

        return (
          <motion.span
            key={i}
            className="absolute block"
            style={style}
            initial={{ scaleX: vertical ? 1 : 0, scaleY: vertical ? 0 : 1, opacity: 0 }}
            whileInView={{ scaleX: 1, scaleY: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: reduce ? 0.3 : 1.35,
              delay: reduce ? 0 : i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        );
      })}
      {!reduce && (
        <motion.span
          className="absolute block"
          style={
            vertical
              ? { left: '50%', top: 0, bottom: 0, width: '1px', backgroundColor: 'rgba(183,154,104,0.34)' }
              : { top: '50%', left: 0, right: 0, height: '1px', backgroundColor: 'rgba(183,154,104,0.28)' }
          }
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
    </div>
  );
}
