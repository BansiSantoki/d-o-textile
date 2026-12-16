import { useEffect } from 'react';
import { seo, site } from '../data/site';

interface SeoOptions {
  title?: string;
  description?: string;
  image?: string;
}

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

/** Sets document title, description and Open Graph tags per page. */
export function useSeo({ title, description, image }: SeoOptions = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} — ${site.name}` : seo.title;
    const desc = description ?? seo.description;
    const img = image ?? seo.ogImage;

    document.title = fullTitle;
    setMeta('meta[name="description"]', 'name', 'description', desc);
    setMeta('meta[property="og:title"]', 'property', 'og:title', fullTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', desc);
    setMeta('meta[property="og:image"]', 'property', 'og:image', img);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  }, [title, description, image]);
}