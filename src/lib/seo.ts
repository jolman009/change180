// Per-page SEO data. index.html holds the homepage defaults; each route
// overrides title, description and canonical URL at runtime via usePageMeta.

import { SHOW_TESTIMONIALS } from "./testimonials";

export const SITE_URL = "https://change180.org";
export const DEFAULT_SHARE_IMAGE = `${SITE_URL}/images/change180-logo.png`;

type Localized = { en: string; es: string };

export interface StaticPageMeta {
  path: string;
  title: Localized;
  description: Localized;
  /** Keep the page out of search results (thank-you pages, 404s). */
  noindex?: boolean;
}

const SUFFIX = " | Change180";

export const PAGE_META = {
  home: {
    path: "/",
    title: {
      en: "Myra Z. Guzman, M.Ed. | Life Coaching in Brownsville, TX",
      es: "Myra Z. Guzman, M.Ed. | Coaching de Vida en Brownsville, TX",
    },
    description: {
      en: "Myra Z. Guzman, M.Ed. - Structured life coaching in Brownsville, Texas with practical accountability, goal setting, and habit building support. Faith-centered personal development coaching for individuals and families. Virtual sessions also available.",
      es: "Myra Z. Guzman, M.Ed. - Coaching de vida estructurado en Brownsville, Texas, con responsabilidad práctica, establecimiento de metas y formación de hábitos. Coaching de desarrollo personal centrado en la fe para personas y familias. Sesiones virtuales disponibles.",
    },
  },
  about: {
    path: "/about",
    title: { en: `About Myra Z. Guzman, M.Ed.${SUFFIX}`, es: `Acerca de Myra Z. Guzman, M.Ed.${SUFFIX}` },
    description: {
      en: "Meet Myra Z. Guzman, M.Ed., founder of Change180. 17+ years helping individuals and families in Brownsville, TX grow through faith-centered life coaching.",
      es: "Conoce a Myra Z. Guzman, M.Ed., fundadora de Change180. Más de 17 años ayudando a personas y familias en Brownsville, TX a crecer con coaching de vida centrado en la fe.",
    },
  },
  services: {
    path: "/services",
    title: { en: `Coaching Services${SUFFIX}`, es: `Servicios de Coaching${SUFFIX}` },
    description: {
      en: "Life Coaching, Learning Lab and Consulting from Change180: accountability, goal setting, habit building and family coaching in Brownsville, TX and online.",
      es: "Coaching de Vida, Learning Lab y Consultoría de Change180: responsabilidad, metas, hábitos y coaching familiar en Brownsville, TX y en línea.",
    },
  },
  packages: {
    path: "/packages",
    title: { en: `Coaching Packages & Pricing${SUFFIX}`, es: `Paquetes y Precios de Coaching${SUFFIX}` },
    description: {
      en: "Compare Change180 coaching packages and prices, from a single Discovery Session to multi-week programs.",
      es: "Compara los paquetes y precios de coaching de Change180, desde una Sesión de Descubrimiento hasta programas de varias semanas.",
    },
  },
  testimonials: {
    path: "/testimonials",
    title: { en: `Client Testimonials${SUFFIX}`, es: `Testimonios de Clientes${SUFFIX}` },
    description: {
      en: "Read what clients say about coaching with Myra Z. Guzman, M.Ed. and Change180.",
      es: "Lee lo que dicen los clientes sobre el coaching con Myra Z. Guzman, M.Ed. y Change180.",
    },
    // Hidden from search until real testimonials replace the placeholders.
    noindex: !SHOW_TESTIMONIALS,
  },
  faq: {
    path: "/faq",
    title: { en: `Frequently Asked Questions${SUFFIX}`, es: `Preguntas Frecuentes${SUFFIX}` },
    description: {
      en: "Answers about life coaching with Change180: how sessions work, virtual options, pricing, and what to expect.",
      es: "Respuestas sobre el coaching de vida con Change180: cómo funcionan las sesiones, opciones virtuales, precios y qué esperar.",
    },
  },
  contact: {
    path: "/contact",
    title: { en: `Contact${SUFFIX}`, es: `Contacto${SUFFIX}` },
    description: {
      en: "Contact Change180 in Brownsville, TX. Send a message or book a session with Myra Z. Guzman, M.Ed.",
      es: "Contacta a Change180 en Brownsville, TX. Envía un mensaje o agenda una sesión con Myra Z. Guzman, M.Ed.",
    },
  },
  blog: {
    path: "/blog",
    title: { en: `Blog${SUFFIX}`, es: `Blog${SUFFIX}` },
    description: {
      en: "Articles on faith, family, parenting and personal growth from Change180 life coach Myra Z. Guzman, M.Ed.",
      es: "Artículos sobre fe, familia, crianza y crecimiento personal de la coach de vida Myra Z. Guzman, M.Ed. de Change180.",
    },
  },
  resources: {
    path: "/resources",
    title: { en: `Free & Premium Resources${SUFFIX}`, es: `Recursos Gratuitos y Premium${SUFFIX}` },
    description: {
      en: "Download free and premium journals, assessments and guides from Change180 to support your personal growth and faith journey.",
      es: "Descarga diarios, evaluaciones y guías gratuitas y premium de Change180 para apoyar tu crecimiento personal y tu camino de fe.",
    },
  },
  quiz: {
    path: "/quiz",
    title: { en: `Which Coaching Is Right for You? Quiz${SUFFIX}`, es: `¿Qué Coaching Es para Ti? Cuestionario${SUFFIX}` },
    description: {
      en: "Take the free Change180 quiz to find the coaching path that fits your goals.",
      es: "Toma el cuestionario gratuito de Change180 para encontrar el camino de coaching que se ajusta a tus metas.",
    },
  },
  downloadThankYou: {
    path: "/downloads/thank-you",
    title: { en: `Thank You${SUFFIX}`, es: `Gracias${SUFFIX}` },
    description: { en: "Your download is on its way.", es: "Tu descarga está en camino." },
    noindex: true,
  },
  notFound: {
    path: "",
    title: { en: `Page Not Found${SUFFIX}`, es: `Página No Encontrada${SUFFIX}` },
    description: { en: "This page could not be found.", es: "No se encontró esta página." },
    noindex: true,
  },
} satisfies Record<string, StaticPageMeta>;

export type PageKey = keyof typeof PAGE_META;

/** Routes that belong in sitemap.xml (everything not marked noindex). */
export const INDEXABLE_PATHS: string[] = Object.values(PAGE_META as Record<string, StaticPageMeta>)
  .filter((page) => !page.noindex)
  .map((page) => page.path);

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
