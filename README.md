# Simone Heeb — Portfolio (Static Version)

A fully static build of the portfolio: **no backend, no database, no server at runtime.** All content lives in one TypeScript file, and `next build` outputs plain HTML/CSS/JS you can host anywhere.

This is a separate track from the full-stack (Nest.js + PostgreSQL) version — use this one now, and switch to the full-stack version later once you have a server, without starting over on the frontend design.

## What's different from the full-stack version

| | Static version | Full-stack version |
|---|---|---|
| Content source | `src/data/content.ts` (edit + rebuild) | Admin panel → API → PostgreSQL |
| Contact form | Opens the visitor's email app (`mailto:`) | Saves to DB, emails you, live inbox |
| Blog posts | Fixed list, pre-rendered at build time | Add/edit/publish from `/admin` |
| Realtime "online" badge | Static (just reflects `availableForWork`) | Live via Pusher Channels |
| Admin panel | Not included (nothing to log into) | `/admin/login` |
| Hosting | Any static host — no Node.js server needed | Needs a Node.js host for the API |

## Editing content

Everything public-facing is in **`src/data/content.ts`**:

```ts
export const landingSettings: LandingSettings = {
  fullName: 'Simone Heeb',
  headline: '...',
  bio: '...',
  skills: [...],
  upworkUrl: '...',
  // ...
};

export const posts: Post[] = [
  { title: '...', slug: '...', excerpt: '...', content: '...', status: 'published', ... },
];
```

Edit this file, then rebuild and redeploy — there's no database or admin login in this version.

## Setup & local development

```bash
npm install
npm run dev        # http://localhost:3000
```

## Building the static site

```bash
npm run build
```

This produces a fully static `out/` folder — plain `.html`, `.css`, and `.js` files, no server process required to run it.

## Deploying `out/`

Any static host works. A few common options:

- **Vercel**: just import the repo, Root Directory = this folder — Vercel detects `output: 'export'` automatically.
- **Netlify**: set the publish directory to `out`.
- **GitHub Pages / Cloudflare Pages**: upload the contents of `out/` directly.
- **Your own server later**: copy `out/` to any static file host (Nginx, Apache, S3, etc.) — no Node.js runtime needed for this version.

## The contact form

Since there's no backend, submitting the form opens the visitor's email client with a pre-filled message (via a `mailto:` link) addressed to whatever you set as `email` in `src/data/content.ts`.

If you'd rather have an in-page submission (no email client popup) without running your own backend, swap `src/components/ContactForm.tsx`'s submit handler for a static-form service — Formspree, Getform, and Web3Forms all give you a plain form endpoint URL, no server code required.

## Moving to the full-stack version later

The component library (`Hero`, `Skills`, `PostList`, `ContactForm`, `Navbar`, `Footer`) and visual design are shared in spirit with the full-stack frontend. When you're ready to add the admin panel, live posts, and a real contact inbox, use the full-stack project instead (Nest.js backend + this same Next.js design, wired to the API rather than `src/data/content.ts`).
