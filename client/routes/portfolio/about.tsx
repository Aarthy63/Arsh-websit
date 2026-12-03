import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Code2, Mail, Sparkles } from "lucide-react";

import {
  PORTFOLIO_EMAIL,
  PORTFOLIO_INSTAGRAM_HANDLE,
  PORTFOLIO_INSTAGRAM_URL,
  PORTFOLIO_NAME,
} from "@/lib/portfolio-contact";

export const Route = createFileRoute("/portfolio/about")({
  head: () => ({ meta: [{ title: `About | ${PORTFOLIO_NAME}` }] }),
  component: PortfolioAbout,
});

function PortfolioAbout() {
  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-gold">About</p>
          <h1 className="display-title mt-4 text-5xl sm:text-6xl">About {PORTFOLIO_NAME}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-primary-foreground/70 sm:text-base">
            I'm a frontend developer focused on building clean, responsive React user interfaces.
            This portfolio showcases selected work, including a school management system UI.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow text-muted-foreground">Skills</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl">What I work with</h2>
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {["React & TypeScript", "Tailwind CSS", "TanStack Router", "Responsive UI", "Component design"].map((s) => (
                <li key={s} className="flex items-center gap-3">
                  <Code2 className="size-4 text-accent" /> {s}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-muted-foreground">Focus</p>
            <h2 className="display-title mt-3 text-3xl sm:text-4xl">School management UI</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              React UI only — dashboards, student records, attendance and fees screens, with no backend
              or data persistence. Built to demonstrate interface design and component structure.
            </p>
            <Link to="/portfolio/school-management" className="button-gold mt-6 inline-flex">
              View showcase <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <Sparkles className="mx-auto size-8 text-accent" />
          <h2 className="display-title mt-4 text-3xl sm:text-4xl">Let's work together</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
            Reach out via Instagram or email.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href={PORTFOLIO_INSTAGRAM_URL} target="_blank" rel="noreferrer" className="button-outline">
              {PORTFOLIO_INSTAGRAM_HANDLE}
            </a>
            <a href={`mailto:${PORTFOLIO_EMAIL}`} className="button-outline">
              {PORTFOLIO_EMAIL}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}