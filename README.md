# Gautam Arunkumar — Personal Portfolio (`oreows.github.io`)

Editorial dark-mode personal portfolio built with **Astro** and **Tailwind CSS** (`@tailwindcss/typography`), showcasing work at **Purdue University** across **Cybersecurity & Networking, Cloud, AI, and Economics**.

## Local Development

```bash
npm install
npm run dev
```

Build and type-check before pushing:

```bash
npm run check
npm run build
npm run preview
```

## Replacing Assets

- **Resume PDF:** Replace `public/resume.pdf` with your actual resume PDF. All Resume links across the site open `/resume.pdf` in a new tab (`target="_blank" rel="noopener noreferrer"`).
- **Portrait:** Drop your portrait image at `public/images/portrait.jpg`. If missing, the home hero automatically displays a stylized Boilermaker Gold `GA` monogram frame.
- **Photography (`/misc/`):** Add your `.jpg` or `.webp` photos under `public/images/photos/` and update `src/data/photography.ts` (`src`, `alt`, and optional `orientation`, `location`, `caption`, `camera`, `settings`).

## Editing Structured Content (`src/data/`)

All structured portfolio sections live in typed TypeScript files inside `src/data/`:

| File | Controls |
| :--- | :--- |
| `src/data/site.ts` | Identity, email, GitHub, LinkedIn, photography Instagram |
| `src/data/skills.ts` | Interactive Skills Bubble Carousel on `/` |
| `src/data/projects.ts` | Projects Hub & 4 Track pages (`/projects/*`) |
| `src/data/experience.ts` | Split Center-Line Timeline on `/experience/` |
| `src/data/education.ts` | Purdue overview, current classes, searchable past classes on `/education/` |
| `src/data/certs.ts` | Earned & In-Progress certifications on `/certs/` |
| `src/data/awards.ts` | Hall of Fame honors on `/awards/` |
| `src/data/research.ts` | Papers, expandable abstracts & BibTeX on `/research/` |
| `src/data/photography.ts` | Masonry gallery & lightbox EXIF metadata on `/misc/` |
| `src/data/misc.ts` | Homelab, Reading List, and Gear cards on `/misc/` |

## Publishing Markdown Case Studies & CTF Write-ups

### Project Case Studies (`src/content/projects/`)

1. Create a Markdown file in `src/content/projects/<slug>.md` with frontmatter matching `src/content.config.ts` (`title`, `subtitle`, `track`, `date`, `role`, `tags`, optional `heroImage`, `draft`, and `resources`).
2. Add `caseStudySlug: '<slug>'` to the matching project entry in `src/data/projects.ts`. A Boilermaker Gold **Read Case Study →** button will appear automatically on that project card.

### CTF Write-ups (`src/content/ctf/`)

1. Copy `src/content/ctf/example-ctf-template.md` to a new `<slug>.md` file.
2. Set `draft: false` when ready to publish. The CTF Write-ups section on `/misc/` automatically remains hidden while zero published entries exist and appears as soon as at least one entry has `draft: false`.

## GitHub Pages Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the Astro site and deploys to GitHub Pages.

- In repository **Settings → Pages**, set **Source** to **GitHub Actions**.
- If deploying to a project sub-repo instead of `oreows.github.io`, uncomment `base: '/repo-name'` in `astro.config.mjs`.
