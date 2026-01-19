export type ProjectCategory =
  | "All"
  | "Construction"
  | "Electrical"
  | "Mechanical"
  | "Plumbing"
  | "Software";

export type ProjectItem = {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  location?: string;
  year?: string;
  image: string; // path under /public
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "p1",
    title: "Commercial Renovation",
    category: "Construction",
    location: "Fort Collins, CO",
    year: "2025",
    image: "/projects/construction-1.jpg",
  },
  {
    id: "p2",
    title: "Electrical Panel Upgrade",
    category: "Electrical",
    location: "Loveland, CO",
    year: "2025",
    image: "/projects/electrical-1.jpg",
  },
  {
    id: "p3",
    title: "Mechanical System Installation",
    category: "Mechanical",
    location: "Denver, CO",
    year: "2024",
    image: "/projects/mechanical-1.jpg",
  },
  {
    id: "p4",
    title: "Plumbing Maintenance Project",
    category: "Plumbing",
    location: "Windsor, CO",
    year: "2024",
    image: "/projects/plumbing-1.jpg",
  },
  {
    id: "p5",
    title: "Internal Dashboard Web App",
    category: "Software",
    location: "Remote",
    year: "2025",
    image: "/projects/software-1.jpg",
  },
];
