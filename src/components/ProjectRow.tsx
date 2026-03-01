"use client";

import { Project, ProjectRowProps } from "@/types/project";
import Link from "next/link";

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function StatusBadge({ status }: { status: Project["status"] }) {
  const styles: Record<Project["status"], string> = {
    Active: "bg-green-100 text-green-800",
    "On Hold": "bg-amber-100 text-amber-800",
    Completed: "bg-gray-100 text-gray-700",
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="py-3 px-4">
        <Link
          href={`/project/${project.id}`}
          className="font-medium text-blue-600 hover:text-blue-800 hover:underline focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 rounded"
        >
          <span
            className="block max-w-[200px] sm:max-w-[280px] truncate"
            title={project.name}
          >
            {project.name || "—"}
          </span>
        </Link>
      </td>
      <td className="py-3 px-4 text-gray-700">
        <span
          className="block max-w-[120px] sm:max-w-[180px] truncate"
          title={project.clientName}
        >
          {project.clientName || "—"}
        </span>
      </td>
      <td className="py-3 px-4">
        <StatusBadge status={project.status} />
      </td>
      <td className="py-3 px-4 text-gray-600 text-sm whitespace-nowrap">
        {formatDate(project.startDate)}
      </td>
      <td className="py-3 px-4 text-gray-600 text-sm whitespace-nowrap">
        {formatDate(project.endDate)}
      </td>
    </tr>
  );
}
