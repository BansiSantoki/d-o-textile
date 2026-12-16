export interface Category {
  id: string;
  number: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  image: string;
  gallery: string[];
  pdf?: string;
  gsm: string;
  width: string;
  composition: string;
  weave: string;
  finish: string;
  application: string;
  moq: string;
  colors: string;
  customisation: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  image?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
  note: string;
}

export interface InquiryFormValues {
  fullName: string;
  company: string;
  whatsapp: string;
  email: string;
  country: string;
  product: string;
  category: string;
  quantity: string;
  gsm: string;
  width: string;
  colour: string;
  message: string;
}