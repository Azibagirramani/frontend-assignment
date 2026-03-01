"use client";

import { useState, useMemo } from "react";
import { ProjectFiltersBar } from "@/components/ProjectFiltersBar";
import { ProjectList } from "@/components/ProjectList";
import { PROJECTS } from "@/data/projects";
import { filterProjects } from "@/lib/filterProjects";
import type { ProjectFilters, ProjectStatus } from "@/types/project";

const EMPTY_FILTERS: ProjectFilters = {
  statuses: [],
  searchQuery: "",
};

export default function DashboardPage() {
  const [filters, setFilters] = useState<ProjectFilters>(EMPTY_FILTERS);

  const filteredProjects = useMemo(
    () => filterProjects(PROJECTS, filters),
    [filters]
  );

  const emptyMessage =
    PROJECTS.length === 0
      ? "No projects available."
      : "No projects match your filters. Try adjusting the status or search.";

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        Project Dashboard
      </h1>

      <ProjectFiltersBar
        selectedStatuses={filters.statuses}
        searchQuery={filters.searchQuery}
        onStatusChange={(statuses: ProjectStatus[]) =>
          setFilters((prev) => ({ ...prev, statuses }))
        }
        onSearchChange={(searchQuery) =>
          setFilters((prev) => ({ ...prev, searchQuery }))
        }
      />

      <ProjectList
        projects={filteredProjects}
        emptyMessage={emptyMessage}
      />
    </main>
  );
}
