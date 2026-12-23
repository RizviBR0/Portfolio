# Sabbir Rizvi — Product Engineer

A multi-page portfolio built with React, TypeScript, Vite and Tailwind CSS.
The homepage introduces Sabbir, shows selected projects, and includes an
interactive design archive. Each case study has its own HTML entry.

## Local development

```bash
npm ci
npm run dev
```

Run `npm run lint` to check the code. `npm run build` type-checks the app
and creates `dist/`. Use `npm run preview` to test the production build.

## Pages and content

| Page | Path |
| --- | --- |
| Home | `/` |
| Blog | `/blog` |
| Individual articles | `/blog/<slug>` |
| Arohon | `/projects/arohon` |
| Loome | `/projects/loome` |
| Woff Space | `/projects/woff-space` |
| Flexpoint | `/projects/flexpoint` |
| Linquo | `/projects/linquo` |
| Sellium | `/projects/sellium` |
| IdeaVault | `/projects/ideavault` |

- Edit projects, case studies and gallery captions in `src/data/projectsData.ts`.
- Update contact links, positions and certificates in `src/data/siteData.ts`.
- Choose the work in the design archive in `src/components/DesignArchive.tsx`.
- Edit the page title, sharing metadata, structured data and JavaScript-free summary in each page’s `index.html`.
- When adding a case study, add its HTML file, `vercel.json` rewrite, home links and modification date in `scripts/blog.tsx`. Vite reads the same routes for development, production and preview.

## Writing a blog post

1. Add a post in `src/data/blog.ts`. Set its publication date, a unique slug, two related slugs and a cover name from `scripts/covers.ts`. The first item is featured. The first three appear on the homepage.
2. Write `content/blog/<slug>.md` with an opening paragraph and unique, plain-text `##` headings. The title and contents list are generated. Use only trusted local Markdown, as the renderer supports embedded HTML.
3. After a substantial edit, set `updated` to the modification date. Run `npm run build` and commit the regenerated `public/sitemap.xml` with the content.

The Vite plugin renders article HTML and metadata before bundling. It also generates the PNG covers from the portfolio mark and original SVG illustrations. The generated `blog/*.html` and `public/blog-art/` files are ignored by Git. Edit their sources instead. Vercel serves each article using `cleanUrls`. The full text, citations and related links work without JavaScript.

## Components and media

The profile card uses the [Liquid Glass button](https://liquidglass.onemorethink.dev/docs).
[Bencho’s ASCII wake](https://bencho.dev/licence) supplies the interactive halftone in
`src/components/ParticlePortrait.tsx`. The original cube is the default when rendering
`<ASCIIWake />`. The portrait uses the dots palette and a flower-shaped mask.
`src/components/portraitParticles.ts` samples the avatar and animates the flecks under
the pointer. `src/components/CardPrint.tsx` draws the moving contours behind it.
The four color palettes in `CardPrint.tsx` blend automatically every six seconds.
[BoardUI](https://www.boardui.com/) accordions display the expandable project and career entries.
Component sources and licenses are in `src/vendor/`. The glass controls fall back to standard
buttons for reduced motion or unavailable WebGL. Linquo loads when a visitor selects Live chat.

The Arohon screens come from its [Google Play listing](https://play.google.com/store/apps/details?id=com.arohon.customer).
The cover and vehicle artwork come from [Arohon](https://arohon.co/). Figtree and Instrument Serif
are served locally through Fontsource. The previews in `src/assets/sites` show public
screens from [Flexpoint](https://www.flexpoint.store/), [Linquo](https://www.linquo.app/)
and [Sellium](https://www.sellium.store/). The creator profiles and sample conversation
come from the respective products’ public demos. The Sellium dashboard, variants
and orders images are mockups of the seller interface with fictional store data.
