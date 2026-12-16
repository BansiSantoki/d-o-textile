import { PageHeader } from '../components/PageHeader';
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
      <PageHeader
        eyebrow="Contact"
        title="Send us your requirement"
        description="WhatsApp is the fastest route and is monitored during business hours. No online ordering or payments take place on this site."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
      />

      <ContactSection showInlineForm />
      <FaqSection previewLimit={5} />
    </main>
  );
}
