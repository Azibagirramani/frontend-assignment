# AI usage disclosure

I designed the solution, made all technical decisions, and own the implementation. AI was used only as an assistive tool for specific tasks below.

## What I did myself

- **Requirements and structure**: Read the brief, decided on Next.js App Router, folder layout (`app/`, `components/`, `data/`, `lib/`, `types/`), and that filtering would be a pure function with no mutation of source data.
- **Data model and edge cases**: Defined the `Project` type, chose optional `endDate` and `description`, and specified mock data that includes long names and missing optional fields.
- **Filter behavior**: Decided on combined status + search (AND), multi-select status with “none selected = all,” and case-insensitive substring search.
- **Detail view**: Chose a separate route (`/project/[id]`) for shareable URLs and simple back navigation.
- **Review and edits**: Every file was reviewed and edited by me; I rewrote or simplified AI-generated code where it didn’t match my intent.

## Where AI was used

- **Cursor (AI-assisted editor)** for: drafting component JSX/TSX and Tailwind class names, suggesting the initial shape of `filterProjects`, and proposing README/AI_USAGE wording. I treated all of this as a starting point and changed it as needed.
- **Boilerplate**: When `create-next-app` failed in the environment, I used AI to speed up creating config files (`package.json`, `tsconfig.json`, Next config, Tailwind/PostCSS); the structure and choices were mine.

## What I changed or rejected from AI suggestions

- **No UI component library**: Assignment allows only basic CSS/Tailwind; I rejected any suggestion to add Radix/MUI or similar.
- **Filter state**: Kept filters in local component state; rejected URL query params for this scope.
- **Detail as a page**: Chose a full page over a slide-over panel for clearer routing and URLs.
- **Mock data**: I specified that edge cases (long name, null `endDate`, missing `description`) be included; AI drafts were adjusted to match.

## What I’d revisit or disagree with

- **Empty-state copy**: The current “No projects match your filters…” is serviceable; I might shorten or make it more product-specific.
- **Status filter**: Checkboxes work; a compact multi-select could be better on small screens in a later iteration.
- **Global 404**: Next.js `notFound()` and segment-level `not-found.tsx` are used for invalid project IDs; I’d confirm whether a root-level `not-found.tsx` is desired for other 404s.

I can explain and defend every part of this code in a follow-up discussion.
