/**
 * CENTRAL BUSINESS CONFIGURATION
 * ------------------------------------------------------------------
 * All values below are EDITABLE PLACEHOLDERS. Replace them with the
 * real business details before launch. Nothing else in the codebase
 * hardcodes contact information.
 */

export const WHATSAPP_NUMBER = '+91 9727066872';

export const site = {
  name: 'Maravelle Textiles',
  shortName: 'Maravelle',
  tagline: 'Premium B2B Textile Manufacturing',
  description:
  'Reliable B2B textile manufacturing with quality-focused production, flexible requirements, and direct inquiry support.',
  phone: '+91 9727066872',
  phones: ['+91 9727066872', '+91 9825246646'],
  email: 'sales@example.com', // placeholder
  addressLines: [
  'Plot No. 17-20, Anjani Industrial Estate',
  'Gothan, Surat 394130',
  'India'],

  hours: [
  { day: 'Monday – Saturday', time: '10:00 — 19:00 IST' },
  { day: 'Sunday', time: 'Closed (inquiries answered next working day)' }],

  mapQuery: 'Plot No. 17-20 Anjani Industrial Estate, Gothan, Surat 394130'
};

export const seo = {
  title: `${site.name} — Premium Fabrics. Precision Manufacturing.`,
  description: site.description,
  ogImage: '/toWEBP/product-01.webp'

};

export const navLinks = [
{ label: 'Home', to: '/' },
{ label: 'About', to: '/about' },
{ label: 'Products', to: '/products' },
{ label: 'Categories', to: '/categories' },
{ label: 'Manufacturing', to: '/manufacturing' },
{ label: 'Quality', to: '/quality' },
{ label: 'Export', to: '/export' },
{ label: 'Contact', to: '/contact' }];