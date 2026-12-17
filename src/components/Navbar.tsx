import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRightIcon, ChevronDownIcon, MenuIcon, XIcon } from 'lucide-react';
import { navLinks } from '../data/site';
import { categories } from '../data/categories';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { triggerPageLoader } from './PageLoader';
import { useInquiry } from '../contexts/InquiryContext';
import { generalMessage, whatsappUrl } from '../utils/whatsapp';
import { EASE } from '../utils/motion';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [catDropdown, setCatDropdown] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);
  const { scrollY } = useScroll();
  const location = useLocation();
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  // Clicking the navbar logo opens Home (/), so omit the redundant "Home" nav item
  const menuLinks = navLinks.filter((link) => link.to !== '/');

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 24));

  useEffect(() => {
    setOpen(false);
    setCatDropdown(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: reduce ? 0 : -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-white/10 bg-[#111111]/95 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-xl'
            : 'border-b border-white/10 bg-[#111111]/90 backdrop-blur-md'
        }`}
      >
        <div
          className={`mx-auto flex max-w-shell items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-8 ${
            scrolled ? 'h-[68px]' : 'h-[78px]'
          }`}
        >
          <Link
            to="/"
            onClick={() => triggerPageLoader()}
            aria-label="Go to homepage"
            className="shrink-0 transition-opacity hover:opacity-95"
          >
            <Logo size="nav" />
          </Link>

          {/* Centered Uppercase Nav Links (Home removed — click logo for Home) */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {menuLinks.map((link) => {
              if (link.to === '/categories') {
                return (
                  <div
                    key={link.to}
                    className="relative"
                    onMouseEnter={() => setCatDropdown(true)}
                    onMouseLeave={() => setCatDropdown(false)}
                  >
                    <NavLink
                      to={link.to}
                      onClick={() => triggerPageLoader()}
                      className="group relative flex items-center gap-1 whitespace-nowrap px-2 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-white/85 transition-colors duration-200 hover:text-white xl:px-3 xl:text-[0.75rem] xl:tracking-[0.08em]"
                    >
                      {({ isActive }) => (
                        <>
                          <span className={isActive ? 'text-gold-light' : undefined}>{link.label}</span>
                          <ChevronDownIcon
                            className={`h-3 w-3 transition-transform duration-200 ${catDropdown ? 'rotate-180' : ''}`}
                          />
                          <span
                            className={`absolute bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-300 ${
                              isActive ? 'w-[calc(100%-1.25rem)]' : 'w-0 group-hover:w-[calc(100%-1.25rem)]'
                            }`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </NavLink>

                    <AnimatePresence>
                      {catDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.2, ease: EASE }}
                          className="absolute left-0 top-full w-72 pt-2"
                        >
                          <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#161616] p-2 shadow-lift">
                            <p className="px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-gold-light">
                              Fabric Categories
                            </p>
                            {categories.map((c) => (
                              <Link
                                key={c.id}
                                to={`/categories/${c.slug}`}
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-white/85 transition-colors hover:bg-white/10 hover:text-gold-light"
                              >
                                <span>{c.name}</span>
                                <span className="text-[0.65rem] text-white/45">{c.number}</span>
                              </Link>
                            ))}
                            <div className="mt-1 border-t border-white/10 pt-1">
                              <Link
                                to="/categories"
                                className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-gold-light hover:bg-white/10"
                              >
                                View All Categories
                                <ArrowUpRightIcon className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  onClick={() => triggerPageLoader()}
                  className="group relative block whitespace-nowrap px-2 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.06em] text-white/85 transition-colors duration-200 hover:text-white xl:px-3 xl:text-[0.75rem] xl:tracking-[0.08em]"
                >
                  {({ isActive }) => (
                    <>
                      <span className={isActive ? 'text-gold-light' : undefined}>{link.label}</span>
                      <span
                        className={`absolute bottom-0.5 left-1/2 h-px -translate-x-1/2 bg-gold transition-all duration-300 ${
                          isActive ? 'w-[calc(100%-1.25rem)]' : 'w-0 group-hover:w-[calc(100%-1.25rem)]'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            <a
              href={whatsappUrl(generalMessage())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/20 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-wider text-white transition-all duration-300 hover:border-[#1FA855] hover:bg-[#1FA855]/15"
            >
              <WhatsAppIcon className="h-3.5 w-3.5 text-[#1FA855]" />
              <span className="hidden xl:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => openInquiry()}
              className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gold px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-wider text-[#111] transition-all duration-300 hover:bg-gold-light"
            >
              "Inquiry Now
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
          >
            <MenuIcon className="h-5 w-5" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Fullscreen Dark Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex flex-col bg-[#111111] text-white lg:hidden"
            initial={{ opacity: 0, y: reduce ? 0 : -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduce ? 0 : -12 }}
            transition={{ duration: 0.28, ease: EASE }}
          >
            <div className="flex h-[78px] items-center justify-between border-b border-white/10 px-5 sm:px-8">
              <Link to="/" onClick={() => setOpen(false)} aria-label="Go to homepage">
                <Logo size="nav" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
              >
                <XIcon className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-6 pt-2 sm:px-8">
              {menuLinks.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, ease: EASE, delay: 0.04 + i * 0.03 }}
                  className="border-b border-white/10"
                >
                  {link.to === '/categories' ? (
                    <div>
                      <div className="flex items-center justify-between py-3.5">
                        <NavLink
                          to={link.to}
                          className={({ isActive }) =>
                            `font-display text-2xl transition-colors ${isActive ? 'text-gold-light' : 'text-white'}`
                          }
                        >
                          {link.label}
                        </NavLink>
                        <button
                          type="button"
                          onClick={() => setMobileCatsOpen((v) => !v)}
                          aria-label="Toggle category list"
                          className="rounded-full border border-white/15 p-2 text-white/75"
                        >
                          <ChevronDownIcon className={`h-4 w-4 transition-transform ${mobileCatsOpen ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      {mobileCatsOpen && (
                        <div className="mb-3 space-y-1.5 pl-3">
                          {categories.map((c) => (
                            <Link
                              key={c.id}
                              to={`/categories/${c.slug}`}
                              className="block py-1.5 text-sm text-white/70 hover:text-gold-light"
                            >
                              {c.number} · {c.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <NavLink
                      to={link.to}
                      className={({ isActive }) =>
                        `flex items-center justify-between py-3.5 font-display text-2xl transition-colors ${
                          isActive ? 'text-gold-light' : 'text-white'
                        }`
                      }
                    >
                      {link.label}
                      <ArrowUpRightIcon className="h-4 w-4 text-gold/70" />
                    </NavLink>
                  )}
                </motion.div>
              ))}
              <div className="border-b border-white/10">
                <NavLink
                  to="/faq"
                  className={({ isActive }) =>
                    `flex items-center justify-between py-3.5 font-display text-2xl transition-colors ${
                      isActive ? 'text-gold-light' : 'text-white'
                    }`
                  }
                >
                  FAQ&apos;s
                  <ArrowUpRightIcon className="h-4 w-4 text-gold/70" />
                </NavLink>
              </div>
            </nav>

            <div className="space-y-2.5 border-t border-white/10 px-5 py-5 sm:px-8">
              <a
                href={whatsappUrl(generalMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1FA855] px-5 py-3.5 text-sm font-semibold text-white"
              >
                <WhatsAppIcon className="h-4 w-4" />
                WhatsApp Inquiry
              </a>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  openInquiry();
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 text-sm font-semibold text-[#111]"
              >
                Request Quotation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
