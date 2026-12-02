// Builds sitemap.xml at build time (see the sitemap plugin in vite.config.ts),
// so new pages and blog posts are listed automatically.

export interface SitemapEntry {
  path: string;
  /** YYYY-MM-DD */
  lastmod?: string;
}

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function buildSitemap(siteUrl: string, entries: SitemapEntry[]): string {
  const urls = entries
    .map(({ path, lastmod }) => {
      const loc = escapeXml(`${siteUrl}${path}`);
      const lastmodTag = lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : "";
      return `  <url>\n    <loc>${loc}</loc>${lastmodTag}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** Reads slug + date from blog markdown files: { "my-post.md": "---\ndate: ..." } */
export function blogEntriesFromFiles(files: Record<string, string>): SitemapEntry[] {
  return Object.entries(files)
    .map(([filename, content]) => {
      const slug = filename.replace(/^.*\//, "").replace(/\.md$/, "");
      const date = content.match(/^date:\s*"?(\d{4}-\d{2}-\d{2})"?/m)?.[1];
      return { path: `/blog/${slug}`, lastmod: date };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}
