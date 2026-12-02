import { describe, it, expect } from "vitest";
import { PAGE_META, INDEXABLE_PATHS, absoluteUrl } from "./seo";
import { buildSitemap, blogEntriesFromFiles } from "./sitemap";

describe("PAGE_META", () => {
  it("has English and Spanish text for every page", () => {
    for (const page of Object.values(PAGE_META)) {
      expect(page.title.en).toBeTruthy();
      expect(page.title.es).toBeTruthy();
      expect(page.description.en).toBeTruthy();
      expect(page.description.es).toBeTruthy();
    }
  });

  it("gives every indexable page a unique title and path", () => {
    const indexable = Object.values(PAGE_META).filter((p) => !("noindex" in p && p.noindex));
    expect(new Set(indexable.map((p) => p.title.en)).size).toBe(indexable.length);
    expect(new Set(indexable.map((p) => p.path)).size).toBe(indexable.length);
  });

  it("leaves thank-you and 404 pages out of the sitemap", () => {
    expect(INDEXABLE_PATHS).not.toContain("/downloads/thank-you");
    expect(INDEXABLE_PATHS).not.toContain("");
    expect(INDEXABLE_PATHS).toContain("/services");
  });
});

describe("absoluteUrl", () => {
  it("prefixes the site domain", () => {
    expect(absoluteUrl("/images/a.webp")).toBe("https://change180.org/images/a.webp");
    expect(absoluteUrl("https://x.com/a")).toBe("https://x.com/a");
  });
});

describe("sitemap", () => {
  it("lists pages and blog posts on change180.org", () => {
    const posts = blogEntriesFromFiles({
      "/src/content/blog/hello-world.md": '---\ntitle: "Hi"\ndate: "2025-01-15"\n---\nBody',
    });
    const xml = buildSitemap("https://change180.org", [{ path: "/" }, ...posts]);
    expect(xml).toContain("<loc>https://change180.org/</loc>");
    expect(xml).toContain("<loc>https://change180.org/blog/hello-world</loc>");
    expect(xml).toContain("<lastmod>2025-01-15</lastmod>");
    expect(xml).not.toContain("change180.com");
  });
});
