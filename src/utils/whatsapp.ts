import { WHATSAPP_NUMBER, site } from '../data/site';
import type { InquiryFormValues, Product } from '../types';

const digits = (value: string) => value.replace(/\D/g, '');

export function whatsappUrl(message: string): string {
  return `https://wa.me/${digits(WHATSAPP_NUMBER)}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message: string): void {
  window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
}

export function generalMessage(context?: string): string {
  return [
  `Hello ${site.name}, I would like to discuss a fabric requirement.`,
  context ? `\nRegarding: ${context}` : '',
  '\nPlease share availability, specifications, sample details and quotation.'].

  filter(Boolean).
  join('\n');
}

export function productMessage(product: Product, quantity = ''): string {
  return [
  `Hello, I am interested in your ${product.name}.`,
  '',
  `Category: ${product.category}`,
  `GSM: ${product.gsm}`,
  `Width: ${product.width}`,
  `Composition: ${product.composition}`,
  `Quantity Requirement: ${quantity || '[please specify]'}`,
  '',
  'Please share availability, specifications, sample details and quotation.'].
  join('\n');
}

export function categoryMessage(categoryName: string): string {
  return [
  `Hello, I would like to inquire about your ${categoryName}.`,
  '',
  'Please share the available range, specifications, sample details and quotation.'].
  join('\n');
}

export function sampleMessage(product: Product): string {
  return [
  `Hello, I would like to request a fabric sample of ${product.name}.`,
  '',
  `Category: ${product.category}`,
  `GSM: ${product.gsm}`,
  `Width: ${product.width}`,
  '',
  'Please share sample availability, dispatch details and lead time.'].
  join('\n');
}

export function quotationMessage(product?: Product): string {
  if (!product) {
    return [
    'Hello, I would like to request a quotation.',
    '',
    'Fabric / Requirement: [please specify]',
    'Quantity: [please specify]',
    '',
    'Please share your best pricing, specifications and lead time.'].
    join('\n');
  }
  return [
  `Hello, I would like to request a quotation for ${product.name}.`,
  '',
  `Category: ${product.category}`,
  `GSM: ${product.gsm}`,
  `Width: ${product.width}`,
  `Composition: ${product.composition}`,
  'Quantity Requirement: [please specify]',
  '',
  'Please share your best pricing and lead time.'].
  join('\n');
}

export function inquiryFormMessage(values: InquiryFormValues): string {
  const row = (label: string, value: string) => value.trim() ? `${label}: ${value.trim()}` : null;

  return [
  `Hello ${site.name}, I would like to send a fabric inquiry.`,
  '',
  row('Name', values.fullName),
  row('Company', values.company),
  row('WhatsApp', values.whatsapp),
  row('Email', values.email),
  row('Country', values.country),
  '',
  row('Product / Fabric', values.product),
  row('Category', values.category),
  row('Required Quantity', values.quantity),
  row('GSM Requirement', values.gsm),
  row('Width Requirement', values.width),
  row('Colour / Design', values.colour),
  row('Message', values.message),
  '',
  'Please share availability, specifications, sample details and quotation.'].

  filter((line) => line !== null).
  join('\n');
}