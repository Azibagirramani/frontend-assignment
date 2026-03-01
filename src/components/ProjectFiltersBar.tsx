"use client";

import { ProjectFiltersBarProps, ProjectStatus } from "@/types/project";
import { PROJECT_STATUSES } from "@/data/projects";

export function ProjectFiltersBar({
  selectedStatuses,
  searchQuery,
  onStatusChange,
  onSearchChange,
}: ProjectFiltersBarProps) {
  function toggleStatus(status: ProjectStatus) {
    if (selectedStatuses.includes(status)) {
      onStatusChange(selectedStatuses.filter((s) => s !== status));
    } else {
      onStatusChange([...selectedStatuses, status]);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-4 border-b border-gray-200 pb-4 mb-4">
      <div className="flex items-center gap-2">
        <span className="text-sm font-medium text-gray-700">Status:</span>
        <div className="flex flex-wrap gap-2">
          {PROJECT_STATUSES.map((status) => (
            <label
              key={status}
              className="inline-flex items-center gap-1.5 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedStatuses.includes(status)}
                onChange={() => toggleStatus(status)}
                className="rounded border-gray-300"
              />
              <span className="text-sm">{status}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="flex-1 min-w-[200px]">
        <input
          type="search"
          placeholder="Search by project or client name..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full max-w-md px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          aria-label="Search projects by name or client"
        />
      </div>
    </div>
  );
}
