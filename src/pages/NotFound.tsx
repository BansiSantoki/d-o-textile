import { PageHeader } from '../components/PageHeader';
import { ButtonLink } from '../components/Button';
import { useSeo } from '../hooks/useSeo';

export function NotFound() {
  useSeo({ title: 'Page not found' });

  return (
    <main>
      <PageHeader
        eyebrow="404"
        title="We couldn’t find that page"
        description="The link may be outdated. Browse the fabric range or contact our sales team directly."
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Not found' }]}
      />

      <div className="mx-auto flex max-w-shell flex-wrap gap-3 px-5 py-16 sm:px-8">
        <ButtonLink to="/" variant="dark" size="lg">
          Return Home
        </ButtonLink>
        <ButtonLink to="/products" variant="primary" size="lg">
          View Catalogue
        </ButtonLink>
        <ButtonLink to="/contact" variant="outline" size="lg">
          Contact Sales
        </ButtonLink>
      </div>
    </main>
  );
}
