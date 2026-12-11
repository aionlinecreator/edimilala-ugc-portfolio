# Project Case Study Template

The reusable page component is `src/components/ProjectCaseStudy.astro`.
Project content is stored in `src/data/projects.ts`.

## What every project record needs

- `slug`: URL path, for example `kami-so`.
- `published`: only set to `true` after the project copy and media are ready for public viewing.
- `brand`: name of the product or in-house brand shown in the work.
- `eyebrow`: label that describes the project type.
- `title` and `subtitle`: the idea in a clear, human-readable form.
- `summary`: a short description of the work, without unsupported outcomes.
- `projectType`: clearly distinguish independent spec work from in-house work.
- `role`: Edi's actual contribution; do not imply a wider team or client engagement if it did not exist.
- `poster`: representative visual stored under `public/images/`.
- `video`: optional video path stored under `public/videos/`.
- `disclosure`: the project relationship and authorship context.
- `facts`: confirmed production details only.
- `sections`: starting point, creative idea, story flow, production approach, or other relevant detail.
- `visuals`: screenshots or frames from the actual work, each with an accurate alt description and caption.
- `externalLinks`: original public posts, where available and authorized to share.

## Disclosure rules

### Independent concept / spec work

Use a clear disclosure close to the video and on the detail page:

> Independently created concept / spec work for portfolio demonstration. Not commissioned by, produced in partnership with, affiliated with, or endorsed by the featured brand.

Do not use client language, client results, or imply a paid engagement.

### In-house content work

Identify the work as in-house content. State Edi's actual end-to-end contribution where confirmed. Do not frame it as an external client collaboration.

## Recommended story structure

1. Starting point: the user problem or communication need.
2. Creative idea: the core message and hook.
3. Story flow: how the narrative or content sequence works.
4. Production approach: format, presenter, interface footage, visuals, or writing method.
5. Selected frames: visual evidence from the actual work.
6. Transparency: type of work and relationship to the brand.

Not every project needs every section. Keep the page factual and concise.

## Publishing UNO Global and Freebuff

When their edits are ready, add new `ProjectDetail` entries in `src/data/projects.ts`. Do not set `published: true` until:

- the final video has been reviewed;
- its role and format are accurately described;
- a poster and supporting frames are selected;
- the independent spec-work disclosure is included;
- product details are checked against what the video actually shows.

The static route is generated automatically from each published project record.
