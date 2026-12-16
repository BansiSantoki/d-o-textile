import { Link } from 'react-router-dom';
import { ArrowUpRightIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { site, WHATSAPP_NUMBER } from '../data/site';
import { categories } from '../data/categories';
import { Logo } from './Logo';
import { WhatsAppIcon } from './WhatsAppIcon';
import { StaggerGroup, RevealItem } from './Reveal';
import { ThreadLines } from './ThreadLines';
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
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#111111] text-white">
      <ThreadLines count={9} color="rgba(255,255,255,0.04)" />

      <div className="relative mx-auto max-w-shell px-5 pb-8 pt-12 sm:px-8 sm:pt-14">
        {/* SomTexFab Signature Giant Callout Box */}
        <Link
          to="/contact"
          className="group mb-10 flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-white/10 bg-[#161616] px-6 py-6 transition-all duration-500 hover:border-gold/50 sm:px-10 sm:py-8"
        >
          <h2 className="font-display text-4xl font-bold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl">
            Let&apos;s <span className="text-stroke transition-colors duration-300 group-hover:text-gold-light">Discuss</span>
          </h2>
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/25 text-white transition-all duration-500 group-hover:rotate-45 group-hover:border-gold group-hover:bg-gold group-hover:text-[#111] sm:h-20 sm:w-20">
            <ArrowUpRightIcon className="h-7 w-7 sm:h-9 sm:w-9" />
          </span>
        </Link>

        <StaggerGroup className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
          <RevealItem>
            <Link to="/" aria-label="Go to homepage" className="inline-block transition-opacity hover:opacity-95">
              <Logo size="footer" />
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-[#bbbbbb]">{site.description}</p>
            <div className="mt-5 space-y-2 text-xs leading-relaxed text-white/65">
              <p className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                <span>{site.addressLines.join(', ')}</span>
              </p>
              <div className="border-t border-white/10 pt-2.5 text-xs text-white/60">
                {site.hours.map((h) => (
                  <p key={h.day}>
                    <span className="text-white/85">{h.day}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </RevealItem>

          <RevealItem>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Say Hello</h3>
            <ul className="mt-5 space-y-4 text-sm text-[#cccccc]">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex items-start gap-2.5 transition-colors duration-300 hover:text-gold-light"
                >
                  <MailIcon className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span className="underline underline-offset-4">{site.email}</span>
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
          </RevealItem>

          <RevealItem>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Fabric Range</h3>
            <ul className="mt-5 space-y-2.5">
              {categories.map((c) => (
                <li key={c.id}>
                  <Link
                    to={`/categories/${c.slug}`}
                    className="text-sm text-[#bbbbbb] transition-colors duration-300 hover:text-gold-light"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>

          <RevealItem>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Quick Links</h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {companyLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-[#bbbbbb] transition-colors duration-300 hover:text-gold-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </RevealItem>
        </StaggerGroup>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All Rights Reserved.
          </p>
          <p>B2B product showcase and inquiry platform — no online ordering or payments.</p>
        </div>
      </div>
    </footer>
  );
}
