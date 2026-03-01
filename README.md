# Project Dashboard

A small frontend module: project list with client-side filtering and project detail view. Built with **Next.js 14** (App Router), **React**, **TypeScript**, and **Tailwind CSS**.

## Setup

```bash
cd project-dashboard
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Assumptions

- **Status filter**: Multi-select (checkboxes). “No status selected” means “show all statuses.”
- **Search**: Case-insensitive, matches substrings in **Project Name** or **Client Name**.
- **Filters**: Combined with AND (project must match selected statuses and search).
- **Detail view**: Implemented as a separate route (`/project/[id]`) for shareable URLs and back/forward behavior.
- **Extra field**: **Description** — optional short text shown on the detail page; documented in `src/types/project.ts` and in the UI as “Description.”
- **Optional fields**: `endDate` and `description` can be missing; UI shows “—” or “No description provided.” Long names are truncated in the list with a `title` tooltip and wrap in the detail view.

## Trade-offs

- **Routing**: Detail is a full page instead of a side panel so URLs are meaningful and we avoid extra state. A panel could be added later with a query param (e.g. `?detail=id`) if needed.
- **No global state**: Filter and list state live in the dashboard page. Enough for the scope; no Redux/Zustand.
- **Mock data**: Single module `src/data/projects.ts`. Easy to swap for an API later by changing that module and the page that reads it.
- **Filter logic**: Pure function in `src/lib/filterProjects.ts`; original data is never mutated.

## Project structure

```
src/
  app/              # Routes: / (dashboard), /project/[id] (detail)
  components/      # ProjectFiltersBar, ProjectList, ProjectRow
  data/            # Mock projects
  lib/             # filterProjects (pure)
  types/           # Project, ProjectFilters, ProjectStatus
```

## AI usage

See **[AI_USAGE.md](./AI_USAGE.md)** for tools used, what was changed or rejected, and any disagreements with AI suggestions.
# frontend-assignment
