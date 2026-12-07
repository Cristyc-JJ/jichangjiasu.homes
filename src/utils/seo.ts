import { SITE } from '@data/site';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    alternateName: SITE.englishName,
    url: SITE.domain,
    logo: `${SITE.domain}/favicon.svg`,
    description: SITE.description,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'editorial',
      email: SITE.contactEmail,
    },
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE.name,
    alternateName: SITE.englishName,
    url: SITE.domain,
    inLanguage: SITE.lang,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.domain}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildWebPageSchema(params: {
  title: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: params.title,
    description: params.description,
    url: params.url.startsWith('http') ? params.url : `${SITE.domain}${params.url}`,
    inLanguage: SITE.lang,
    isPartOf: {
      '@type': 'WebSite',
      url: SITE.domain,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `${SITE.domain}${item.url}`,
    })),
  };
}

export function buildItemListSchema(
  name: string,
  description: string,
  items: { name: string; url: string; position: number }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    description,
    itemListElement: items.map((item) => ({
      '@type': 'ListItem',
      position: item.position,
      name: item.name,
      url: item.url.startsWith('http') ? item.url : `${SITE.domain}${item.url}`,
    })),
  };
}

export function buildArticleSchema(params: {
  type?: 'Article' | 'BlogPosting';
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  section?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': params.type ?? 'Article',
    headline: params.title,
    description: params.description,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': params.url.startsWith('http') ? params.url : `${SITE.domain}${params.url}`,
    },
    datePublished: params.datePublished,
    dateModified: params.dateModified,
    articleSection: params.section ?? '2026机场推荐与网络加速评测',
    inLanguage: SITE.lang,
    author: {
      '@type': 'Organization',
      name: `${SITE.name}编辑部`,
      url: SITE.domain,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.name,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.domain}/favicon.svg`,
      },
    },
  };
}

export function buildFAQSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
