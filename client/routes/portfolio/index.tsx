import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, GraduationCap, Mail, Sparkles } from "lucide-react";

import {
  PORTFOLIO_EMAIL,
  PORTFOLIO_INSTAGRAM_HANDLE,
  PORTFOLIO_INSTAGRAM_URL,
  PORTFOLIO_NAME,
} from "@/lib/portfolio-contact";

export const Route = createFileRoute("/portfolio/")({
  head: () => ({
    meta: [
      { title: `${PORTFOLIO_NAME} | Portfolio` },
      { name: "description", content: "Portfolio showcase by yourlillone." },
    ],
  }),
  component: PortfolioHome,
});

const highlights = [
  { title: "Frontend Development", text: "Modern React interfaces with clean, responsive UI." },
  { title: "School Management UI", text: "Dashboards, student records and attendance screens." },
  { title: "Portfolio & Branding", text: "Personal and client-facing showcase websites." },
];

function PortfolioHome() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="eyebrow text-gold">Portfolio</p>
          <h1 className="display-title mt-4 text-5xl sm:text-6xl">
            Hi, I'm {PORTFOLIO_NAME}.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-primary-foreground/70 sm:text-base">
            I design and build React user interfaces — including a school management system showcase.
            React UI only, focused on clean, modern, responsive experiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/portfolio/projects" className="button-gold">
              View projects <ArrowRight className="size-4" />
            </Link>
            <Link to="/portfolio/contact" className="button-outline">
              Get in touch
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="eyebrow text-muted-foreground">What I do</p>
        <h2 className="display-title mt-3 text-3xl sm:text-4xl">Highlights</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((h) => (
            <div key={h.title} className="border border-border bg-card p-6">
              <Sparkles className="size-6 text-accent" />
              <h3 className="mt-4 font-serif text-xl">{h.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{h.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="eyebrow text-muted-foreground">School management</p>
              <h2 className="display-title mt-3 text-3xl sm:text-4xl">
                School management system UI
              </h2>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                A React-only showcase of a school management dashboard: student records, attendance,
                classes and fees — UI display, no backend.
              </p>
              <Link to="/portfolio/school-management" className="button-gold mt-6 inline-flex">
                Open showcase <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["Students", "Attendance", "Classes", "Fees"].map((label) => (
                <div key={label} className="grid place-items-center border border-border bg-card p-6 text-center">
                  <GraduationCap className="size-6 text-accent" />
                  <p className="mt-2 text-sm font-medium">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
        <p className="eyebrow text-muted-foreground">Let's connect</p>
        <h2 className="display-title mt-3 text-3xl sm:text-4xl">Reach out</h2>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <a href={PORTFOLIO_INSTAGRAM_URL} target="_blank" rel="noreferrer" className="button-outline">
            <Briefcase className="size-4" /> Instagram
          </a>
          <a href={`mailto:${PORTFOLIO_EMAIL}`} className="button-outline">
            <Mail className="size-4" /> Email
          </a>
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          {PORTFOLIO_INSTAGRAM_HANDLE} · {PORTFOLIO_EMAIL}
        </p>
      </section>
    </>
  );
}