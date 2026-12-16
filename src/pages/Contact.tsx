import { ContactSection } from '../components/sections/ContactSection';
import { FaqSection } from '../components/sections/FaqSection';
import { useSeo } from '../hooks/useSeo';

export function Contact() {
  useSeo({
    title: 'Contact',
    description:
      'Contact our sales team by WhatsApp, phone or email for fabric inquiries, samples and quotations.',
  });

  return (
    <main>
      <ContactSection showInlineForm topOffset />
      <FaqSection previewLimit={5} />
    </main>
  );
}
