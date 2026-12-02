import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import { SITE_URL, INDEXABLE_PATHS } from "./src/lib/seo";
import { buildSitemap, blogEntriesFromFiles } from "./src/lib/sitemap";

// Writes dist/sitemap.xml with every page plus every blog post.
function sitemapPlugin(): Plugin {
  return {
    name: "change180-sitemap",
    apply: "build",
    generateBundle() {
      const blogDir = path.resolve(__dirname, "src/content/blog");
      const blogFiles = Object.fromEntries(
        fs
          .readdirSync(blogDir)
          .filter((file) => file.endsWith(".md"))
          .map((file) => [file, fs.readFileSync(path.join(blogDir, file), "utf8")]),
      );
      const entries = [
        ...INDEXABLE_PATHS.map((p) => ({ path: p })),
        ...blogEntriesFromFiles(blogFiles),
      ];
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap(SITE_URL, entries) });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  build: {
    sourcemap: "hidden",
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "framer-motion": ["framer-motion"],
          "markdown": ["react-markdown", "remark-gfm"],
          "calendly": ["react-calendly"],
        },
      },
    },
  },
  plugins: [react(), sitemapPlugin(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
