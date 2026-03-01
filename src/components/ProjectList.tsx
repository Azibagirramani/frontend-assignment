"use client";

import { Project, ProjectListProps } from "@/types/project";
import { ProjectRow } from "./ProjectRow";

export function ProjectList({ projects, emptyMessage }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div
        className="py-12 px-4 text-center text-gray-500 border border-dashed border-gray-300 rounded-lg bg-gray-50"
        role="status"
        aria-live="polite"
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full divide-y divide-gray-200 text-left">
        <thead className="bg-gray-50">
          <tr>
            <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Project Name
            </th>
            <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Client Name
            </th>
            <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Status
            </th>
            <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              Start Date
            </th>
            <th className="py-3 px-4 text-xs font-semibold text-gray-600 uppercase tracking-wider">
              End Date
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-100">
          {projects.map((project) => (
            <ProjectRow key={project.id} project={project} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
