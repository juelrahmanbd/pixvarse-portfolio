# Grafit Blog Archive & URL Migration Plan

- **Archive Date:** 2026-12-06
- **Archived Datasets:**
  - `docs/archive/grafit-blog-backup/blog-posts.json` (62 imported Grafit articles)
  - `docs/archive/grafit-blog-backup/blog-categories.json` (7 imported Grafit categories: `branding`, `content-marketing`, `development`, `news`, `product-marketing`, `saas`, `web-design`)
- **Archived Authors:** Jakub Startek, Jakub Zieliński, Błażej Krzepina, Adam Muchowski, Marcin Warno, Tomasz Szlachcikowski.
- **Migration Policy:**
  - Old imported Grafit articles and categories are removed from active Next.js routes, navigation, and `sitemap.xml`.
  - No blanket 301 redirects to `/` are created for unrelated Grafit articles.
  - All old Grafit `/blog/*` and `/blog/category/*` slugs that do not match the new 10 original Pixvarse articles or 4 Pixvarse categories naturally return `404 Not Found`.
  - New Pixvarse editorial blog routes live at `/blog`, `/blog/category/[slug]` (4 categories), and `/blog/[slug]` (10 original articles authored by Juel Rahman).
