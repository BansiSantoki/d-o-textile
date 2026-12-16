import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { XIcon } from 'lucide-react';
import { useInquiry } from '../contexts/InquiryContext';
import { categories } from '../data/categories';
import { inquiryFormMessage, openWhatsApp } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';
import type { InquiryFormValues } from '../types';

const EMPTY: InquiryFormValues = {
  fullName: '',
  company: '',
  whatsapp: '',
  email: '',
  country: '',
  product: '',
  category: '',
  quantity: '',
  gsm: '',
  width: '',
  colour: '',
  message: '',
};

const fieldClass =
  'w-full rounded-lg border border-white/15 bg-[#1d1d1d] px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 transition-colors duration-200 focus:border-gold focus:outline-none';

const labelClass = 'mb-1.5 block text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/70';

export function InquiryModal() {
  const { isOpen, closeInquiry, prefill } = useInquiry();
  const reduce = useReducedMotion();
  const [values, setValues] = useState<InquiryFormValues>(EMPTY);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setValues({ ...EMPTY, ...prefill });
      setTouched(false);
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeInquiry();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeInquiry]);

  const isValid = useMemo(
    () => values.fullName.trim() !== '' && values.whatsapp.trim() !== '' && values.product.trim() !== '',
    [values]
  );

  const set =
    (key: keyof InquiryFormValues) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!isValid) return;
    openWhatsApp(inquiryFormMessage(values));
    closeInquiry();
  };

  const showError = (key: keyof InquiryFormValues) => touched && values[key].trim() === '';

  const fields: React.ReactNode[] = [
    <div key="name">
      <label className={labelClass} htmlFor="inq-name">
        Full Name *
      </label>
      <input
        id="inq-name"
        className={fieldClass}
        value={values.fullName}
        onChange={set('fullName')}
        required
        aria-invalid={showError('fullName')}
      />
      {showError('fullName') && <p className="mt-1 text-xs text-gold-light">Please enter your name.</p>}
    </div>,
    <div key="company">
      <label className={labelClass} htmlFor="inq-company">
        Company Name
      </label>
      <input id="inq-company" className={fieldClass} value={values.company} onChange={set('company')} />
    </div>,
    <div key="whatsapp">
      <label className={labelClass} htmlFor="inq-whatsapp">
        WhatsApp Number *
      </label>
      <input
        id="inq-whatsapp"
        type="tel"
        className={fieldClass}
        value={values.whatsapp}
        onChange={set('whatsapp')}
        required
        aria-invalid={showError('whatsapp')}
      />
      {showError('whatsapp') && <p className="mt-1 text-xs text-gold-light">Please enter a WhatsApp number.</p>}
    </div>,
    <div key="email">
      <label className={labelClass} htmlFor="inq-email">
        Email
      </label>
      <input id="inq-email" type="email" className={fieldClass} value={values.email} onChange={set('email')} />
    </div>,
    <div key="country">
      <label className={labelClass} htmlFor="inq-country">
        Country
      </label>
      <input id="inq-country" className={fieldClass} value={values.country} onChange={set('country')} />
    </div>,
    <div key="product">
      <label className={labelClass} htmlFor="inq-product">
        Product / Fabric *
      </label>
      <input
        id="inq-product"
        className={fieldClass}
        value={values.product}
        onChange={set('product')}
        required
        aria-invalid={showError('product')}
      />
      {showError('product') && <p className="mt-1 text-xs text-gold-light">Please tell us which fabric you need.</p>}
    </div>,
    <div key="category">
      <label className={labelClass} htmlFor="inq-category">
        Category
      </label>
      <select id="inq-category" className={fieldClass} value={values.category} onChange={set('category')}>
        <option value="">Select a category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>
    </div>,
    <div key="quantity">
      <label className={labelClass} htmlFor="inq-quantity">
        Required Quantity
      </label>
      <input
        id="inq-quantity"
        className={fieldClass}
        placeholder="e.g. 5,000 meters"
        value={values.quantity}
        onChange={set('quantity')}
      />
    </div>,
    <div key="gsm">
      <label className={labelClass} htmlFor="inq-gsm">
        GSM Requirement
      </label>
      <input id="inq-gsm" className={fieldClass} value={values.gsm} onChange={set('gsm')} />
    </div>,
    <div key="width">
      <label className={labelClass} htmlFor="inq-width">
        Width Requirement
      </label>
      <input id="inq-width" className={fieldClass} value={values.width} onChange={set('width')} />
    </div>,
    <div key="colour" className="sm:col-span-2">
      <label className={labelClass} htmlFor="inq-colour">
        Colour / Design Requirement
      </label>
      <input id="inq-colour" className={fieldClass} value={values.colour} onChange={set('colour')} />
    </div>,
    <div key="message" className="sm:col-span-2">
      <label className={labelClass} htmlFor="inq-message">
        Message
      </label>
      <textarea
        id="inq-message"
        rows={3}
        className={`${fieldClass} resize-none`}
        value={values.message}
        onChange={set('message')}
      />
    </div>,
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-title"
        >
          <motion.button
            type="button"
            aria-label="Close inquiry form"
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeInquiry}
          />

          <motion.div
            className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-2xl border border-white/15 bg-[#161616] text-white shadow-lift sm:max-w-2xl sm:rounded-2xl"
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.97, y: reduce ? 0 : 10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/10 bg-[#111] px-6 py-5">
              <div>
                <p className="label-micro text-gold-light">B2B Quotation &amp; Inquiry</p>
                <h2 id="inquiry-title" className="font-display mt-1.5 text-2xl leading-tight text-white sm:text-3xl">
                  Send Your Fabric Inquiry
                </h2>
              </div>
              <button
                type="button"
                onClick={closeInquiry}
                aria-label="Close"
                className="rounded-full border border-white/20 p-2 text-white transition-colors duration-200 hover:border-gold hover:bg-white/10"
              >
                <XIcon className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-6">
              <motion.div
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: { transition: { staggerChildren: reduce ? 0 : 0.03, delayChildren: 0.05 } },
                }}
              >
                {fields.map((field, i) => (
                  <motion.div
                    key={i}
                    className={(field as React.ReactElement).props.className?.includes('sm:col-span-2') ? 'sm:col-span-2' : ''}
                    variants={{
                      hidden: { opacity: 0, y: reduce ? 0 : 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    {field}
                  </motion.div>
                ))}
              </motion.div>

              <p className="mt-5 text-xs leading-relaxed text-white/60">
                Your details are formatted into a WhatsApp message — nothing is stored on this site. No payment or
                ordering takes place here.
              </p>

              <button
                type="submit"
                className="mt-4 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#1FA855] px-6 py-3.5 text-sm font-semibold text-white shadow-card transition-all duration-300 hover:bg-[#188a45] hover:shadow-lift"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Send Inquiry on WhatsApp
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
