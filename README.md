# Bipul Mondal: Developer Portfolio

A personal portfolio built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**. Every fact on the site comes from Bipul's CV and GitHub profile.

The hero is an interactive route graph. It runs Dijkstra's algorithm in the browser to find the shortest path between technologies. Each project panel includes a diagram of that project's architecture.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

Requires Node.js 18.18 or newer.

## Editing content

All text, links, projects, skills, education and the timeline live in **`src/data/site.ts`**. No component contains hard-coded content, so most updates are one file.

| To change | Edit |
| --- | --- |
| Email, social links, resume path | `site` in `src/data/site.ts` |
| Hero headline and intro | `hero` |
| Add or change a project | `projects` (and a diagram in `src/components/ProjectDiagram.tsx`) |
| Skills | `skillGroups`, `otherSkills` |
| "Open to opportunities" badge | `availability` (set `show: false` to hide it) |
| Rotating hero words | `roleWords` |
| LeetCode / Codeforces / GeeksforGeeks | `practicePlatforms`: add a `url` and the chip becomes a link |
| Project screenshots | drop images in `public/projects/` and add an `image` field (`src`, `alt`, `width`, `height`) to the project; it replaces the diagram and gets a hover zoom |
| Education, certificates, timeline | `education`, `certificates`, `training`, `journey` |
| Resume file | replace `public/Bipul_Mondal_CV.pdf` (keep the name, or update `site.resume`) |
| Colours | CSS variables at the top of `src/app/globals.css` |
| Nodes in the hero graph | `nodes` and `edges` in `src/components/RouteGraph.tsx` |

**Skills are evidence, not ratings.** The filter highlights which skills each project used (set through `usedIn`). No proficiency percentages are invented.

## Environment variables

Copy `.env.example` to `.env.local`. All variables are optional.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL, Open Graph and sitemap. On Vercel it falls back to the production domain automatically. |
| `RESEND_API_KEY` | Enables real email delivery from the contact form via [Resend](https://resend.com). |
| `CONTACT_FROM_EMAIL` | Sender address for Resend. Defaults to `Portfolio <onboarding@resend.dev>`, which can only deliver to the email that owns your Resend account. Verify your own domain to send from it. |
| `GITHUB_TOKEN` | Raises the GitHub API rate limit for the activity section. No scopes needed. |
| `GITHUB_API_URL` | Override the GitHub API base URL (testing or GitHub Enterprise). |

### How the contact form behaves

1. The browser validates the fields and shows inline errors.
2. The form posts to `/api/contact`, which validates again, applies a basic rate limit and a honeypot field, then sends the email through Resend.
3. If `RESEND_API_KEY` isn't set, or sending fails, the visitor's email app opens with the message pre-filled, so a message is never silently lost.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js; no build settings are needed.
3. (Optional) Add the environment variables above under **Settings → Environment Variables**, then redeploy.
4. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to your final domain so link previews use the right address.

The home page is statically generated and re-generated at most once an hour, which keeps the GitHub section fresh without slowing page loads. If GitHub's API is unavailable, that section shows a link to the profile instead of numbers.

## What's inside

```
src/
  app/            layout, page, API route, SEO files (sitemap, robots, icon, Open Graph image)
  components/     one file per section, plus navbar, theme toggle, loader, cursor, backgrounds
  data/site.ts    all content
  lib/            Dijkstra, GitHub API client, contact validation
public/           resume PDF
```

Design and motion: aurora background with grain, glassmorphism and animated gradient borders, a floating navbar with a sliding active indicator, a bento About section, 3D tilt cards, magnetic buttons, an interactive particle field, a cursor-reactive name, Lenis smooth scrolling, a circular View Transition theme switch, a scroll-lit timeline, and a custom cursor for mouse users only. Also structured data (JSON-LD) and Open Graph and Twitter cards.

Motion primitives live in `src/components/motion/` (`Magnetic`, `Tilt`, `Reveal`, `SplitText`, `CountUp`).

## Accessibility and performance

- Semantic landmarks, a skip link, visible keyboard focus and labelled controls throughout.
- The graph nodes work with keyboard (Tab, then Enter or Space).
- `prefers-reduced-motion` turns off the loader, cursor, smooth scrolling, particles, entrance animations and drifting background, and shows the final state of every animation.
- Fonts are bundled (no external font requests). Pages are statically generated and animation code is limited to the sections that need it.

## Notes

- The resume PDF is generated from the CV. Keep it updated alongside `src/data/site.ts`.
- The site shows the email address from the CV, and the PDF may include a phone number. Remove either if you'd rather not publish them.
