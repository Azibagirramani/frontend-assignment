import { Project, ProjectStatus } from "@/types/project";

/**
 * Mock project data. Includes edge cases:
 * - Long project names
 * - Missing optional fields (endDate, description)
 * - Variety of statuses
 */
export const PROJECTS: Project[] = [
  {
    id: "1",
    name: "Website Redesign",
    clientName: "Acme Corp",
    status: "Active",
    startDate: "2024-01-15",
    endDate: "2024-06-30",
    description: "Full redesign of corporate website with new CMS.",
  },
  {
    id: "2",
    name: "Mobile App Phase 2",
    clientName: "TechStart Inc",
    status: "On Hold",
    startDate: "2023-11-01",
    endDate: null,
    description: "Second phase of the mobile application development.",
  },
  {
    id: "3",
    name: "API Integration",
    clientName: "Global Logistics Ltd",
    status: "Completed",
    startDate: "2023-06-01",
    endDate: "2023-12-15",
  },
  {
    id: "4",
    name: "Enterprise Resource Planning System Migration and Consolidation Project",
    clientName: "MegaCorp Industries",
    status: "Active",
    startDate: "2024-02-01",
    endDate: "2025-03-31",
    description: "Migration from legacy ERP to cloud-based solution.",
  },
  {
    id: "5",
    name: "Brand Refresh",
    clientName: "SmallBiz Co",
    status: "Completed",
    startDate: "2023-09-01",
    endDate: "2023-11-30",
  },
  {
    id: "6",
    name: "Data Analytics Dashboard",
    clientName: "Finance First",
    status: "Active",
    startDate: "2024-03-01",
    endDate: null,
    description: "Real-time analytics and reporting dashboard.",
  },
  {
    id: "7",
    name: "Legacy System Audit",
    clientName: "Healthcare Partners",
    status: "On Hold",
    startDate: "2023-08-15",
    endDate: null,
  },
];

export const PROJECT_STATUSES: ProjectStatus[] = ["Active", "On Hold", "Completed"];
