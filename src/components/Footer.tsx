import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { site, WHATSAPP_NUMBER } from '../data/site';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { StaggerGroup, RevealItem } from './Reveal';
import { useInquiry } from '../contexts/InquiryContext';
import { generalMessage, whatsappUrl } from '../utils/whatsapp';

const companyLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Manufacturing', to: '/manufacturing' },
  { label: 'Quality Assurance', to: '/quality' },
  { label: 'Export & Logistics', to: '/export' },
  { label: "FAQ's", to: '/faq' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const { openInquiry } = useInquiry();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#111111] text-white">

      <div className="relative mx-auto max-w-shell px-5 pb-8 pt-12 sm:px-8 sm:pt-14">
        {/* SomTexFab Signature Giant Callout Box */}
        <Link
          to="/contact"
          className="group mb-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#161616] px-6 py-6 transition-all duration-500 hover:border-gold/50 sm:px-10 sm:py-8"
        >
          <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
            Let&apos;s <span className="text-stroke [--stroke-bg:#161616] transition-colors duration-300 group-hover:text-gold-light">Discuss</span>
          </h2>
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-[#111] sm:h-20 sm:w-20">
            <ArrowUpRightIcon className="h-7 w-7 sm:h-9 sm:w-9" />
          </span>
        </Link>

        <StaggerGroup className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-10" gap={0.1}>
          <RevealItem className="lg:col-span-4">
            <Link to="/" aria-label="Go to homepage" className="inline-block transition-opacity hover:opacity-95">
              <Logo size="footer" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-[#bbbbbb]">{site.description}</p>
            <p className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/70">
              <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
              <span>{site.addressLines.join(', ')}</span>
            </p>
          </RevealItem>

          <RevealItem className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Say Hello</h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#cccccc]">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2.5 transition-colors duration-300 hover:text-gold-light"
                >
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="break-all underline underline-offset-4">{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  {site.phones.map((num, idx) => (
                    <span key={num} className="inline-flex items-center gap-1.5">
                      {idx > 0 && <span className="text-white/40">/</span>}
                      <a
                        href={`tel:${num.replace(/\s/g, '')}`}
                        className="transition-colors duration-300 hover:text-gold-light"
                      >
                        {num}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li>
                <a
                  href={whatsappUrl(generalMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors duration-300 hover:text-[#1FA855]"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#1FA855]" />
                  {WHATSAPP_NUMBER}
                </a>
              </li>
            </ul>
            <div className="mt-5 flex items-start gap-2.5 border-t border-white/10 pt-4 text-xs leading-relaxed text-white/60">
              <ClockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
              <div className="space-y-1">
                {site.hours.map((h) => (
                  <p key={h.day}>
                    <span className="text-white/85">{h.day}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </RevealItem>

          <RevealItem className="md:col-span-2 lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Quick Links</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 text-sm text-[#bbbbbb] transition-colors duration-300 hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => openInquiry()}
                className="group inline-flex w-full items-center justify-between rounded-xl border border-white/15 bg-[#161616] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-gold hover:text-gold-light"
              >
                <span>Request a Quotation</span>
                <ArrowUpRightIcon className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </RevealItem>
        </StaggerGroup>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
          </p>
          <p>B2B product showcase and inquiry platform — no online ordering or payments.</p>
        </div>
      </div>
    </footer>
  );
}
