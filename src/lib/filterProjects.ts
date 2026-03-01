import { Project, ProjectFilters } from "@/types/project";

/**
 * Filters projects by status and search query.
 * Does not mutate the original array; returns a new array of matching projects.
 */
export function filterProjects(
  projects: Project[],
  filters: ProjectFilters
): Project[] {
  return projects.filter((project) => {
    const matchesStatus =
      filters.statuses.length === 0 ||
      filters.statuses.includes(project.status);

    const query = filters.searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      project.name.toLowerCase().includes(query) ||
      project.clientName.toLowerCase().includes(query);

    return matchesStatus && matchesSearch;
  });
}
