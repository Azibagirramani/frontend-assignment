import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { ProjectDetailPageProps } from "@/types/project";

function formatDate(dateStr: string | null): string {
  if (!dateStr) return "—";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-8">
      <Link
        href="/"
        className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
      >
        ← Back to dashboard
      </Link>

      <div className="border border-gray-200 rounded-lg bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
          <h1 className="text-xl font-bold text-gray-900 break-words">
            {project.name || "—"}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {project.clientName || "—"}
          </p>
        </div>

        <dl className="px-6 py-4 space-y-4">
          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Status
            </dt>
            <dd className="mt-1">
              <span
                className={`inline-block px-2 py-0.5 rounded text-sm font-medium ${
                  project.status === "Active"
                    ? "bg-green-100 text-green-800"
                    : project.status === "On Hold"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-gray-100 text-gray-700"
                }`}
              >
                {project.status}
              </span>
            </dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Start Date
            </dt>
            <dd className="mt-1 text-gray-900">{formatDate(project.startDate)}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              End Date
            </dt>
            <dd className="mt-1 text-gray-900">{formatDate(project.endDate)}</dd>
          </div>

          <div>
            <dt className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Description
            </dt>
            <dd className="mt-1 text-gray-700 break-words">
              {project.description ?? "No description provided."}
            </dd>
          </div>
        </dl>
      </div>
    </main>
  );
}
