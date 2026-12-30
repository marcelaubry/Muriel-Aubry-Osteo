# Muriel Aubry Ostéopathie

Modernized bilingual website for [murielaubryosteo.info](https://www.murielaubryosteo.info), built with Astro as a static site.

## Stack

- Astro 7, TypeScript, vanilla CSS and JavaScript
- Static output; no server-side runtime required
- French pages at the root and English pages under `/en/`
- Localized content centralized in `src/data/`
- Responsive sky-blue visual system in `src/styles/global.css`

## Commands

```bash
npm install
npm run dev       # local development
npm run build     # production build in dist/
npm run preview   # serve the production build locally
npm run check     # Astro and TypeScript diagnostics
```

## Content and routing

The site preserves the legacy French route names so existing links continue to work:

| Section | French | English |
| --- | --- | --- |
| Home | `/` | `/en/` |
| Therapist | `/th-rapeute/` | `/en/th-rapeute/` |
| Questions | `/questions/` | `/en/questions/` |
| Contact | `/nous-joindre/` | `/en/nous-joindre/` |
| Privacy | `/about-7/` | `/en/about-7/` |

Legacy blog URLs redirect away because the blog was removed. Legacy password-request URLs redirect to the localized contact page because the private parking document and password flow were removed.

## Contact methods

Appointments are arranged directly by WhatsApp, text message or email; there are no input forms.

## GitHub Pages

The `Deploy GitHub Pages` workflow builds the site with the repository's project-path base and publishes `dist/` to the `gh-pages` branch after pushes to `main`. In the repository's Pages settings, use “Deploy from a branch” with `gh-pages` and `/ (root)`.

## Required imagery

- `public/assets/images/muriel-aubry-profile.jpg` is the original therapist portrait.
- `public/assets/images/contact-room.webp` is a color-corrected, optimized contact-page photograph.
- Other imagery has been optimized to WebP from the original site's public assets.
