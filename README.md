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
| Password request | `/demande-de-mot-de-passe/` | `/en/demande-de-mot-de-passe/` |
| Privacy | `/about-7/` | `/en/about-7/` |

Legacy blog URLs redirect to the localized contact page because the blog was removed.

## Forms

The appointment and password-request forms are static `mailto:` forms. They open the visitor's email application with a prefilled message rather than claiming to transmit data through a backend. A production deployment should replace them with a secure form service or booking system.

## Required imagery

- `public/assets/images/muriel-aubry-profile.jpg` is the original therapist portrait.
- `public/assets/images/contact-room-original.jpg` is the original, unmodified contact-page photograph.
- Other imagery has been optimized to WebP from the original site's public assets.
