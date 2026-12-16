import { Link } from 'react-router-dom';
import { ChevronRightIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { ThreadLines } from './ThreadLines';
import { EASE } from '../utils/motion';

interface Crumb {
  label: string;
  to?: string;
}

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
}

export function PageHeader({ eyebrow, title, description, crumbs = [] }: PageHeaderProps) {
  const reduce = useReducedMotion();

  return (
    <header className="som-lines relative overflow-hidden border-b border-white/10 bg-[#161616] pb-10 pt-[104px] text-white sm:pb-14 sm:pt-[118px]">
      <ThreadLines count={5} color="rgba(255,255,255,0.04)" />

      <div className="relative mx-auto max-w-shell px-5 sm:px-8">
        {crumbs.length > 0 && (
          <motion.nav
            aria-label="Breadcrumb"
            initial={{ opacity: 0, y: reduce ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="mb-6 flex flex-wrap items-center gap-1.5 text-[0.74rem] text-white/60"
          >
            {crumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRightIcon className="h-3 w-3 text-gold" aria-hidden="true" />}
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors duration-300 hover:text-gold-light">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-white">{crumb.label}</span>
                )}
              </span>
            ))}
          </motion.nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE, delay: 0.05 }}
        >
          <span className="dot-titl">{eyebrow}</span>
        </motion.div>

        <div className="mt-6 overflow-hidden">
          <motion.h1
            initial={{ y: reduce ? 0 : '110%', opacity: reduce ? 0 : 1 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.85, ease: EASE, delay: 0.1 }}
            className="font-display max-w-4xl text-[2.45rem] leading-[1.08] text-white sm:text-[3.6rem]"
          >
            {title}
          </motion.h1>
        </div>

        {description && (
          <motion.p
            initial={{ opacity: 0, y: reduce ? 0 : 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.22 }}
            className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-[#cccccc]"
          >
            {description}
          </motion.p>
        )}
      </div>
    </header>
  );
}
