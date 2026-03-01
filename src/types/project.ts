export type ProjectStatus = "Active" | "On Hold" | "Completed";

export interface Project {
  id: string;
  name: string;
  clientName: string;
  status: ProjectStatus;
  startDate: string;
  endDate: string | null; // optional: some projects may be ongoing
  /** Extra field: brief description for the detail view */
  description?: string;
}

export interface ProjectFilters {
  statuses: ProjectStatus[];
  searchQuery: string;
}

export interface ProjectFiltersBarProps {
  selectedStatuses: ProjectStatus[];
  searchQuery: string;
  onStatusChange: (statuses: ProjectStatus[]) => void;
  onSearchChange: (query: string) => void;
}

export interface ProjectListProps {
  projects: Project[];
  emptyMessage: string;
}

export interface ProjectRowProps {
  project: Project;
}

export interface ProjectDetailPageProps {
  params: Promise<{ id: string }>;
}
