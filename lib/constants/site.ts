import type { NavItem } from "@/types";

/**
 * URL pública del sitio, para canonical y Open Graph (WhatsApp exige URLs
 * absolutas). Definir NEXT_PUBLIC_SITE_URL con el dominio final; en Vercel, si
 * falta, se usa el dominio de producción del proyecto.
 */
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  url: siteUrl,
  name: "Ivan Donalson",
  tagline: "Meditación · Mentalismo · Conocimiento",
  // TODO(copy): descripción SEO definitiva
  description:
    "Sitio oficial de Ivan Donalson. Meditación, mentalismo y conocimiento: conoce su trabajo y todos sus canales oficiales.",
  locale: "es_MX",
  /** Vista previa al compartir links: logo horizontal sobre blanco (PNG, WhatsApp no admite SVG) */
  ogImage: {
    url: "/assets/images/og/ivan-donalson-og.png",
    width: 1200,
    height: 630,
    type: "image/png",
    alt: "Logo de Ivan Donalson",
  },
} as const;

export const sectionIds = {
  hero: "inicio",
  about: "sobre-ivan",
  contact: "canales",
} as const;

export const routes = {
  home: "/",
  biography: "/biografia",
} as const;

export const navItems: NavItem[] = [
  { label: "Sobre Ivan", href: `#${sectionIds.about}` },
  { label: "Biografía", href: routes.biography },
  { label: "Canales", href: `#${sectionIds.contact}` },
];

/** Nav de las páginas internas (biografía) */
export const pageNavItems: NavItem[] = [{ label: "Inicio", href: routes.home }];
