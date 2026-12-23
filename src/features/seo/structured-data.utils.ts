import { contactLinks } from '@/features/common/contact.utils';
import { Route } from '@/features/common/routes.utils';
import {
  getTranslations,
  type Language,
} from '@/features/i18n/i18n.translations';
import { getLocalizedPath } from '@/features/i18n/i18n.utils';

export type JsonLdNode = Record<string, unknown>;

export interface Crumb {
  name: string;
  path: string;
}

const SITE = 'https://jerna.digital';
const BUSINESS_ID = `${SITE}/#business`;
const PERSON_ID = `${SITE}/#jose`;
const WEBSITE_ID = `${SITE}/#website`;

/** The business, the person behind it and the site; the same on every page. */
export function getSiteGraph(lang: Language): JsonLdNode[] {
  const t = getTranslations(lang);
  const servicesUrl = `${SITE}${getLocalizedPath(lang, Route.Services)}`;

  return [
    {
      '@type': 'ProfessionalService',
      '@id': BUSINESS_ID,
      name: t.site.name,
      description: t.site.description,
      url: `${SITE}/`,
      logo: `${SITE}/logo.png`,
      image: `${SITE}/og-image.png`,
      email: contactLinks.email,
      founder: { '@id': PERSON_ID },
      areaServed: 'Worldwide',
      knowsLanguage: ['en', 'es'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: t.nav.services,
        itemListElement: t.services.items.map((service) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: service.title,
            description: service.description,
            url: `${servicesUrl}#${service.id}`,
            provider: { '@id': BUSINESS_ID },
          },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Jose Escobar',
      jobTitle: 'Fractional CTO',
      url: `${SITE}${getLocalizedPath(lang, Route.About)}`,
      worksFor: { '@id': BUSINESS_ID },
      sameAs: [contactLinks.linkedin, contactLinks.github],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      name: t.site.name,
      url: `${SITE}/`,
      inLanguage: ['en', 'es'],
      publisher: { '@id': BUSINESS_ID },
    },
  ];
}

export function getBreadcrumbs(lang: Language, crumbs: Crumb[]): JsonLdNode {
  const home = { name: getTranslations(lang).nav.home, path: Route.Home };
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [home, ...crumbs].map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: `${SITE}${getLocalizedPath(lang, path)}`,
    })),
  };
}

export function getFaqPage(
  faq: { question: string; answer: string }[]
): JsonLdNode {
  return {
    '@type': 'FAQPage',
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

export function getArticle(article: {
  title: string;
  description: string;
  url: string;
  image: string;
  lang: Language;
  publishedAt?: Date | undefined;
}): JsonLdNode {
  return {
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    image: article.image,
    inLanguage: article.lang,
    mainEntityOfPage: article.url,
    ...(article.publishedAt && {
      datePublished: article.publishedAt.toISOString(),
    }),
    author: { '@id': PERSON_ID },
    publisher: { '@id': BUSINESS_ID },
  };
}

/** Escapes `<` so page data can never close the script element. */
export function serializeJsonLd(nodes: JsonLdNode[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': nodes,
  }).replace(/</g, '\\u003c');
}
