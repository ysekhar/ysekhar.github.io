# Yogish Sekhar — Public Website

Source repository: [ysekhar/ysekhar.github.io](https://github.com/ysekhar/ysekhar.github.io)

Personal executive website for [yogish-sekhar.com](https://www.yogish-sekhar.com), built with:

- Next.js 16 (App Router)
- React 19 + TypeScript (strict)
- Tailwind CSS 4 + shadcn/ui (New York, blue)
- ESLint (Next.js config)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — local development (Turbopack)
- `npm run dev:webpack` — Webpack fallback
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — lint checks

## Site structure

Single-page home with anchored sections:

| Section | Anchor |
|---------|--------|
| Hero | `#top` |
| Thesis | `#thesis` |
| Advisory | `#consulting` |
| Work areas | `#work` |
| Three layers | `#focus` |
| Open source | `#open-source` |
| Writing | `#writing` |
| Background | `#background` |
| Interests | `#interests` |

## Deployment

Production deploys on **Vercel** (recommended for Next.js App Router, edge OG images, and RSS/robots routes).

### Vercel setup

1. Import [ysekhar/ysekhar.github.io](https://github.com/ysekhar/ysekhar.github.io) in Vercel (Framework Preset: Next.js).
2. Add custom domains: `www.yogish-sekhar.com` and `yogish-sekhar.com`.
3. Point DNS to Vercel (replace GitHub Pages records):
   - `www` → CNAME to `cname.vercel-dns.com`
   - apex (`@`) → A records to Vercel (`76.76.21.21`) or ALIAS/ANAME per your DNS provider
4. In GitHub repo **Settings → Pages**, disable GitHub Pages once Vercel serves the domain (avoids conflicting hosts).

Preview deploys run automatically on pull requests. Production tracks `main`.

Set `NEXT_PUBLIC_SITE_URL` only if the deploy hostname differs from `https://www.yogish-sekhar.com`.
