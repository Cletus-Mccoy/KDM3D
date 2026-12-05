/** Shared site facts and per-page metadata. Used by the app and by scripts/prerender.mjs. */
export const SITE_URL = 'https://kadanskonsult.be';
export const CONTACT_EMAIL = 'kasper.daems@kadanskonsult.be';
export const FORM_ID = 'mnjybgrr';

/**
 * The private AI/office server package is a draft until the owner has approved scope,
 * wording and price. While false the page is noindex, not in the sitemap and not linked.
 * Preview the published variant with VITE_PUBLISH_PACKAGE=true npm run build.
 */
export const PACKAGE_PUBLISHED = import.meta.env.VITE_PUBLISH_PACKAGE === 'true';
export const PACKAGE_PATH = '/prive-ai-server';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  index: boolean;
}

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Engineering consultant in Rotselaar | Kadans Konsult',
    description:
      'Onafhankelijk technisch advies door Kasper Daems: Lean, procesautomatisering en rapid prototyping. Vanuit Rotselaar, werkzaam in heel Vlaanderen.',
    index: true,
  },
  {
    path: '/maker',
    title: '3D-printen op maat in Rotselaar | Kadans Konsult',
    description:
      '3D-printen op maat, hulp bij je ontwerp en controle op printbaarheid. Prototypes en onderdelen in PLA, PETG of resin, vanuit Rotselaar.',
    index: true,
  },
  {
    path: PACKAGE_PATH,
    title: 'Privé AI- en kantoorserver op eigen hardware | Kadans Konsult',
    description:
      'Installatie en maandelijks onderhoud van een eigen AI-assistent en kantooromgeving op hardware die van jou is.',
    index: PACKAGE_PUBLISHED,
  },
  {
    path: '/privacy',
    title: 'Privacyverklaring | Kadans Konsult',
    description: 'Welke gegevens Kadans Konsult verwerkt via deze website en het contactformulier.',
    index: true,
  },
];

export const notFoundMeta: PageMeta = {
  path: '/404',
  title: 'Pagina niet gevonden | Kadans Konsult',
  description: 'Deze pagina bestaat niet.',
  index: false,
};

export function metaFor(path: string): PageMeta {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path;
  return pages.find((p) => p.path === clean) ?? notFoundMeta;
}

/** Only facts that are already visible on the site. */
export const organisationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Kadans Konsult',
  legalName: 'Kadans Konsult BV',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/og-image.png`,
  email: CONTACT_EMAIL,
  vatID: 'BE0803578880',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Bergenhof 54',
    postalCode: '3111',
    addressLocality: 'Rotselaar',
    addressCountry: 'BE',
  },
  areaServed: 'Vlaanderen',
  founder: { '@type': 'Person', name: 'Kasper Daems' },
  sameAs: ['https://be.linkedin.com/in/kasper-daems-91b6a2132'],
};
