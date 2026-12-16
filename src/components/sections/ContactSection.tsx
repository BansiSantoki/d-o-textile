import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from 'lucide-react';
import { site, WHATSAPP_NUMBER } from '../../data/site';
import { products } from '../../data/products';
import { SectionHeading } from '../SectionHeading';
import { RevealItem, StaggerGroup, Reveal } from '../Reveal';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { useInquiry } from '../../contexts/InquiryContext';
import { generalMessage, inquiryFormMessage, openWhatsApp, quotationMessage, whatsappUrl } from '../../utils/whatsapp';
import { EASE } from '../../utils/motion';

interface InlineFormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  product: string;
  quantity: string;
  message: string;
}

const EMPTY_FORM: InlineFormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  product: '',
  quantity: '',
  message: '',
};

const inputCls =
  'w-full rounded-lg border border-white/15 bg-[#1d1d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 transition-colors duration-200 focus:border-gold focus:outline-none';
const lblCls = 'mb-1.5 block text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-white/70';

export function ContactSection({
  showInlineForm = false,
  topOffset = false,
}: {
  showInlineForm?: boolean;
  topOffset?: boolean;
}) {
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();
  const [form, setForm] = useState<InlineFormState>(EMPTY_FORM);
  const [touched, setTouched] = useState(false);

  const cards = [
    {
      icon: <WhatsAppIcon className="h-4 w-4" />,
      label: 'WhatsApp',
      value: WHATSAPP_NUMBER,
      href: whatsappUrl(generalMessage()),
      external: true,
    },
    {
      icon: <PhoneIcon className="h-4 w-4" />,
      label: 'Phone',
      value: site.phones.join(' / '),
      phones: site.phones,
    },
    {
      icon: <MailIcon className="h-4 w-4" />,
      label: 'Email',
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: <MapPinIcon className="h-4 w-4" />,
      label: 'Address',
      value: site.addressLines.join(', '),
    },
  ];

  const isFormValid = form.fullName.trim() !== '' && (form.phone.trim() !== '' || form.email.trim() !== '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!isFormValid) return;

    openWhatsApp(
      inquiryFormMessage({
        fullName: form.fullName,
        company: form.company,
        whatsapp: form.phone,
        email: form.email,
        country: '',
        product: form.product || 'General fabric inquiry',
        category: '',
        quantity: form.quantity,
        gsm: '',
        width: '',
        colour: '',
        message: form.message,
      })
    );
  };

  return (
    <section
      className={`bg-[#1d1d1d] text-white ${
        topOffset ? 'pb-12 pt-[104px] sm:pb-16 sm:pt-[118px]' : 'py-12 sm:py-16'
      }`}
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title={<span id="contact-heading">Talk to our sales team</span>}
          description="Send your requirement with as much specification detail as you have — GSM, width, composition and quantity get you a faster, more accurate response."
        />

        <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Left Column: Contact Cards, Hours, Direct CTAs */}
          <div className="flex flex-col">
            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2" gap={0.08} amount={0.1}>
              {cards.map((card) => (
                <RevealItem key={card.label}>
                  <div className="h-full rounded-2xl border border-white/10 bg-[#161616] p-5 transition-all duration-300 hover:border-gold/50">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-light">
                      {card.icon}
                    </span>
                    <p className="label-micro mt-4 text-white/50">{card.label}</p>
                    {card.phones ? (
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[0.9rem] font-medium text-white">
                        {card.phones.map((num, idx) => (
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
                      </div>
                    ) : card.href ? (
                      <a
                        href={card.href}
                        target={card.external ? '_blank' : undefined}
                        rel={card.external ? 'noopener noreferrer' : undefined}
                        className="mt-1.5 block text-[0.9rem] font-medium text-white transition-colors duration-300 hover:text-gold-light"
                      >
                        {card.value}
                      </a>
                    ) : (
                      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-white/90">{card.value}</p>
                    )}
                  </div>
                </RevealItem>
              ))}
            </StaggerGroup>

            <Reveal delay={0.1} amount={0.1} className="mt-4">
              <div className="rounded-2xl border border-white/10 bg-[#161616] p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold-light">
                  <ClockIcon className="h-4 w-4" />
                </span>
                <p className="label-micro mt-4 text-white/50">Business Hours</p>
                <ul className="mt-2 space-y-1.5 text-[0.88rem] text-white">
                  {site.hours.map((h) => (
                    <li key={h.day} className="flex flex-wrap justify-between gap-2">
                      <span className="font-medium">{h.day}</span>
                      <span className="text-white/65">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <StaggerGroup className="mt-6 flex flex-wrap gap-2.5" gap={0.06} delay={0.15} amount={0.1}>
              <RevealItem y={10}>
                <a
                  href={whatsappUrl(generalMessage())}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1FA855] px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#188a45]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp Inquiry
                </a>
              </RevealItem>
              <RevealItem y={10}>
                <a
                  href={`tel:${site.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-gold"
                >
                  <PhoneIcon className="h-4 w-4" />
                  Call Us
                </a>
              </RevealItem>
              <RevealItem y={10}>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-gold"
                >
                  <MailIcon className="h-4 w-4" />
                  Email Us
                </a>
              </RevealItem>
              <RevealItem y={10}>
                <button
                  type="button"
                  onClick={() => openInquiry()}
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-3 text-sm font-semibold text-[#111] transition-colors duration-300 hover:bg-gold-light"
                >
                  Request Quotation
                </button>
              </RevealItem>
            </StaggerGroup>

            <Reveal delay={0.2} amount={0.1} className="mt-4">
              <a
                href={whatsappUrl(quotationMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-white/65 underline underline-offset-4 transition-colors duration-300 hover:text-gold-light"
              >
                Or send a quotation request straight to WhatsApp
              </a>
            </Reveal>

            {showInlineForm && (
              <motion.div
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="mt-6 min-h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-[#161616]"
              >
                <iframe
                  title={`Map showing the location of ${site.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                  loading="lazy"
                  className="h-full min-h-[260px] w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            )}
          </div>

          {/* Right Column: Inline Form on Contact page, or Balanced Quotation Card + Google Map on Home */}
          {showInlineForm ? (
            <div className="rounded-2xl border border-white/15 bg-[#161616] p-6 shadow-lift sm:p-8">
              <p className="label-micro text-gold-light">Direct Quotation Form</p>
              <h3 className="font-display mt-2 text-2xl text-white sm:text-3xl">
                Submit a Fabric or Quotation Inquiry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#bbbbbb]">
                Complete the fields below to format a structured B2B inquiry directly for our WhatsApp sales desk.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className={lblCls} htmlFor="cf-name">
                    Full Name *
                  </label>
                  <input
                    id="cf-name"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
                    placeholder="Your full name"
                    className={inputCls}
                  />
                  {touched && !form.fullName.trim() && (
                    <p className="mt-1 text-xs text-gold-light">Please enter your full name.</p>
                  )}
                </div>

                <div>
                  <label className={lblCls} htmlFor="cf-email">
                    Email *
                  </label>
                  <input
                    id="cf-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                    placeholder="name@company.com"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={lblCls} htmlFor="cf-phone">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="cf-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+91 ..."
                    className={inputCls}
                  />
                  {touched && !form.phone.trim() && !form.email.trim() && (
                    <p className="mt-1 text-xs text-gold-light">Please provide a phone number or email.</p>
                  )}
                </div>

                <div>
                  <label className={lblCls} htmlFor="cf-company">
                    Company Name
                  </label>
                  <input
                    id="cf-company"
                    value={form.company}
                    onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
                    placeholder="Company or buying house"
                    className={inputCls}
                  />
                </div>

                <div>
                  <label className={lblCls} htmlFor="cf-product">
                    Product / Fabric Interest
                  </label>
                  <select
                    id="cf-product"
                    value={form.product}
                    onChange={(e) => setForm((p) => ({ ...p, product: e.target.value }))}
                    className={inputCls}
                  >
                    <option value="">Select a fabric or custom requirement</option>
                    {products.map((p) => (
                      <option key={p.id} value={p.name}>
                        {p.name} ({p.category})
                      </option>
                    ))}
                    <option value="Custom Fabric Development">Custom Fabric Development</option>
                  </select>
                </div>

                <div>
                  <label className={lblCls} htmlFor="cf-qty">
                    Quantity
                  </label>
                  <input
                    id="cf-qty"
                    value={form.quantity}
                    onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))}
                    placeholder="e.g. 5,000 meters"
                    className={inputCls}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={lblCls} htmlFor="cf-message">
                    Message &amp; Specifications
                  </label>
                  <textarea
                    id="cf-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Share target GSM, width, weave, finish, shade or destination details..."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <div className="sm:col-span-2 space-y-3 pt-1">
                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[#1FA855] px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:bg-[#188a45] hover:shadow-lift"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Send Inquiry via WhatsApp
                  </button>
                  <p className="text-[0.72rem] leading-relaxed text-white/55">
                    Note: This site operates as a static frontend without a backend database or mail server — submitting
                    this form opens a pre-filled WhatsApp message to our sales desk. To enable server-side email
                    delivery later, connect an API endpoint or form service to the form handler.
                  </p>
                </div>
              </form>
            </div>
          ) : (
            <div className="flex flex-col gap-5">
              <motion.div
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#161616] p-7 shadow-lift"
              >
                <div>
                  <span className="dot-titl">Direct Quotation Desk</span>
                  <h3 className="font-display mt-5 text-2xl leading-tight text-white sm:text-3xl">
                    Ready to discuss GSM, width, sampling or bulk pricing?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#bbbbbb]">
                    Every order begins with a specification conversation. Open our structured quotation form or message
                    our WhatsApp desk directly with your fabric brief.
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openInquiry()}
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-[#111] shadow-gold transition-colors hover:bg-gold-light"
                  >
                    Open Quotation Form
                  </button>
                  <a
                    href={whatsappUrl(quotationMessage())}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-gold hover:bg-white/10"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#1FA855]" />
                    WhatsApp Quote
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.65, ease: EASE, delay: 0.08 }}
                className="min-h-[260px] overflow-hidden rounded-2xl border border-white/15 bg-[#161616]"
              >
                <iframe
                  title={`Map showing the location of ${site.name}`}
                  src={`https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`}
                  loading="lazy"
                  className="h-full min-h-[260px] w-full border-0"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
