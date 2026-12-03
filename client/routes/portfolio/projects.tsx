import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, GraduationCap, LayoutDashboard, Users } from "lucide-react";

import { PORTFOLIO_NAME } from "@/lib/portfolio-contact";

export const Route = createFileRoute("/portfolio/projects")({
  head: () => ({ meta: [{ title: `Projects | ${PORTFOLIO_NAME}` }] }),
  component: PortfolioProjects,
});

const projects = [
  {
    title: "School Management System UI",
    description: "React-only showcase: student records, attendance, classes and fees dashboard.",
    to: "/portfolio/school-management",
    icon: GraduationCap,
  },
  {
    title: "Portfolio Website",
    description: "Personal portfolio with 5 pages, responsive layout and contact integration.",
    to: "/portfolio",
    icon: Briefcase,
  },
  {
    title: "Dashboard Layout",
    description: "Admin-style dashboard shell with navigation and cards.",
    to: "/portfolio/school-management",
    icon: LayoutDashboard,
  },
  {
    title: "Student Directory",
    description: "Searchable list of students with profile cards.",
    to: "/portfolio/school-management",
    icon: Users,
  },
];

function PortfolioProjects() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-gold">Work</p>
          <h1 className="display-title mt-4 text-5xl sm:text-6xl">Projects</h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-primary-foreground/70 sm:text-base">
            A selection of React UI projects and showcases.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p) => (
            <Link
              key={p.title}
              to={p.to}
              className="group border border-border bg-card p-6 transition hover:border-accent"
            >
              <p.icon className="size-6 text-accent" />
              <h3 className="mt-4 font-serif text-xl">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{p.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-accent">
                View <ArrowRight className="size-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}