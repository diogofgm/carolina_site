# carolinamagro.pt

Jekyll version of Carolina Magro's website, hosted on GitHub Pages.

## Before going live

1. Copy the images from the WordPress site while it is still online: `bash scripts/fetch-images.sh`, then commit `assets/images/site`.
2. Set `form_endpoint` in `_config.yml` (for example a Formspree form). While it is empty, the contact form opens the visitor's email app.
3. In the repository's **Settings > Pages**, deploy from the default branch.
4. Point the domain's DNS at GitHub Pages. Leave any MX (email) records as they are.

## Editing

| What | Where |
| --- | --- |
| Clinics | `_data/clinics.yml` |
| Services | `_data/services.yml` |
| Career timeline | `_data/timeline.yml` |
| Menu | `_data/navigation.yml` |
| Gallery photos | top of `galeria.html` |
| Page text | the `.html` file of each page |
| Colours and layout | `assets/css/site.css` |

`en/` only redirects old English addresses to the Portuguese pages.

## Run locally

```
bundle install
bundle exec jekyll serve
```
