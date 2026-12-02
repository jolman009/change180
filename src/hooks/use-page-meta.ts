import { useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { PAGE_META, type PageKey, absoluteUrl, DEFAULT_SHARE_IMAGE } from "@/lib/seo";

export interface PageMeta {
  title: string;
  description: string;
  /** Path such as "/services". Omit to skip the canonical tag (e.g. 404). */
  path?: string;
  image?: string;
  noindex?: boolean;
  ogType?: "website" | "article";
}

/** Find or create a <meta>/<link> in <head> and set one attribute on it. */
function setHeadTag(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function metaByName(name: string, content: string) {
  setHeadTag(`meta[name="${name}"]`, () => {
    const m = document.createElement("meta");
    m.setAttribute("name", name);
    return m;
  }, "content", content);
}

function metaByProperty(property: string, content: string) {
  setHeadTag(`meta[property="${property}"]`, () => {
    const m = document.createElement("meta");
    m.setAttribute("property", property);
    return m;
  }, "content", content);
}

/**
 * Sets the browser title, description, canonical URL and social-share tags
 * for the current page. Google renders JavaScript, so these per-page values
 * are what it indexes instead of the homepage defaults in index.html.
 */
export function usePageMeta({ title, description, path, image, noindex, ogType = "website" }: PageMeta) {
  useEffect(() => {
    const url = path !== undefined ? absoluteUrl(path) : undefined;
    const shareImage = image ? absoluteUrl(image) : DEFAULT_SHARE_IMAGE;

    document.title = title;
    metaByName("description", description);
    metaByName("robots", noindex ? "noindex, follow" : "index, follow");

    const canonical = document.head.querySelector('link[rel="canonical"]');
    if (url) {
      setHeadTag('link[rel="canonical"]', () => {
        const l = document.createElement("link");
        l.setAttribute("rel", "canonical");
        return l;
      }, "href", url);
      metaByProperty("og:url", url);
    } else {
      canonical?.remove();
    }

    metaByProperty("og:title", title);
    metaByProperty("og:description", description);
    metaByProperty("og:type", ogType);
    metaByProperty("og:image", shareImage);
    metaByName("twitter:title", title);
    metaByName("twitter:description", description);
    metaByName("twitter:image", shareImage);
  }, [title, description, path, image, noindex, ogType]);
}

/** Shortcut for the fixed pages listed in PAGE_META, in the current language. */
export function useStaticPageMeta(key: PageKey) {
  const { language } = useLanguage();
  const page = PAGE_META[key];
  const isNotFound = key === "notFound";
  usePageMeta({
    title: page.title[language],
    description: page.description[language],
    path: isNotFound ? undefined : page.path,
    noindex: "noindex" in page ? page.noindex : false,
  });
}
