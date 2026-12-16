import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../utils/motion';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  amount?: number;
  once?: boolean;
}

/** Reusable scroll-reveal wrapper: opacity + translateY, viewport triggered. */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.7,
  className,
  amount = 0.06,
  once = true
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: reduce ? 0.3 : duration, ease: EASE, delay }}>
      
      {children}
    </motion.div>);

}

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  gap?: number;
  delay?: number;
  amount?: number;
}

/** Parent that staggers direct <RevealItem> children. */
export function StaggerGroup({ children, className, gap = 0.08, delay = 0, amount = 0.06 }: StaggerProps) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}>
      
      {children}
    </motion.div>);

}

export function RevealItem({
  children,
  className,
  y = 22




}: {children: React.ReactNode;className?: string;y?: number;}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : y },
        show: { opacity: 1, y: 0, transition: { duration: reduce ? 0.3 : 0.65, ease: EASE } }
      }}>
      
      {children}
    </motion.div>);

}