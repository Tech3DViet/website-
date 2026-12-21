# tech3dviet.com

Static website for Tech3D Viet, served by GitHub Pages (custom domain in `CNAME`).

- Pages are plain HTML: `index.html`, `rvm-to-gltf/`, `news/`, `contact/`, `privacy/`, `404.html`. `home/` redirects to `/` for old links.
- News: add a post at the top of the `NEWS` list in `tools/gen.js` (slug, date, title, summary, image, body HTML), then regenerate. It gets its own page `news/<slug>/`, an entry on `news/` and a line in `sitemap.xml`.
- `tools/gen.js` writes every page (shared header and footer). Edit it, then run:
  Add `SITE_CNAME=0` to leave out `CNAME` (testing at https://tech3dviet.github.io/website-/ before the domain moves).
  `SITE_EMAIL=<public contact address> node tools/gen.js .`
- Preview: `node tools/serve.js .` then open http://localhost:8765
- Styles: `assets/css/site.css` (bump `?v=` in `tools/gen.js` after changing it). Images: `assets/img/`.
- CAD Viewer is a paid app: never write "free" in the copy.
