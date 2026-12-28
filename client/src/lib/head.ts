import { useEffect } from "react";

const SITE_NAME = "STUAPS";
const DEFAULT_DESCRIPTION =
  "Invoice reconciliation, students, properties, payroll and financial statements for student accommodation providers.";

interface PageMetaOptions {
  /** Page-specific title; rendered as "Title · STUAPS". Pass nothing for the site-root title. */
  title?: string;
  /** Falls back to the app-wide description when omitted. */
  description?: string;
  /** Set for pages with no unique public content (auth forms, etc.) so search engines don't index them. */
  noindex?: boolean;
}

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function removeMetaTag(attr: "name" | "property", key: string) {
  document.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function setLinkTag(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/**
 * Sets this page's title, description, canonical URL and Open Graph/Twitter
 * tags. This is a client-rendered SPA with no prerendering, so these only
 * apply once the page has hydrated — fine for browser tabs, bookmarks and
 * same-session navigation, but a share-preview bot that doesn't execute JS
 * still sees index.html's static defaults (set to the public landing page).
 */
export function usePageMeta({ title, description, noindex }: PageMetaOptions) {
  useEffect(() => {
    const fullTitle = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} — Student Accommodation Invoicing & Reconciliation`;
    const desc = description ?? DEFAULT_DESCRIPTION;
    const canonicalUrl = window.location.origin + window.location.pathname;
    const imageUrl = window.location.origin + "/og-image.png";

    document.title = fullTitle;
    setMetaTag("name", "description", desc);
    setLinkTag("canonical", canonicalUrl);

    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("property", "og:title", fullTitle);
    setMetaTag("property", "og:description", desc);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:image", imageUrl);

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", fullTitle);
    setMetaTag("name", "twitter:description", desc);
    setMetaTag("name", "twitter:image", imageUrl);

    if (noindex) {
      setMetaTag("name", "robots", "noindex, nofollow");
    } else {
      removeMetaTag("name", "robots");
    }
  }, [title, description, noindex]);
}
