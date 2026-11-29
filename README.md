# odonexus.github.io

Static website of OdoNexus: plain HTML, CSS and a little JavaScript, no build step.

## Pages

| Path | Page | Theme |
| --- | --- | --- |
| `/` | OdoNexus home | gold |
| `/ai/` | AI addons landing | violet (`data-theme="ai"`) |
| `/odoo-devkit/` | Odoo DevKit: landing, documentation and licence (`odoo-devkit/`) | gold |

- `assets/brand.css`: colour themes and the global menu, shared by every page.
- `assets/site.css`, `assets/site.js`: page styles and behaviour of home and AI; `assets/home.css`: home only.
- A new addon category gets its own folder and theme, a line in the "Addons" menu of every page (the menu is
  repeated in each HTML file, including those in `odoo-devkit/`) and a card under "Addon categories" on the home page.
- The AI pages state no addon count and no Odoo version: more addons are planned.
- Store link: <https://apps.odoo.com/apps/modules/browse?author=OdoNexus> (Addons menu on every page, plus the home and AI pages). Prices stay in the store.
- Only claim what the products do; the Odoo Apps listings and the DevKit page are the source for wording.

## Preview

Links between the pages are absolute, so serve the repository root:

```bash
python3 -m http.server 8000
```

## Publish

The `odonexus/odoo-devkit` repository used to serve `/odoo-devkit/`. That address now comes from the folder
here, so after pushing this repository turn GitHub Pages off in `odonexus/odoo-devkit` (Settings, Pages),
or its project site can take over the path. Its README and issue tracker stay where they are.

Push `main` and keep Pages on "Deploy from a branch" with `main` and `/ (root)`. The repository must be
named exactly `odonexus.github.io`; the canonical and `og:` URLs assume it.

## Media

`media/*.mp4` and `*.jpg` are converted with ffmpeg from the GIFs in the addons repository
(`onx_ai*/static/description/`); `devkit.mp4` is a crop of `odoo-devkit/assets/img/orm/1.gif`. Posters are
still frames of each clip. Addon icons are copied from `scripts/listing_icons/` in the docs repository;
`assets/icon.svg` is the OdoNexus wordmark and `assets/favicon.svg` its "odo" letters on a square.
