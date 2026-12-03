import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";

import {
  PORTFOLIO_EMAIL,
  PORTFOLIO_INSTAGRAM_HANDLE,
  PORTFOLIO_INSTAGRAM_URL,
  PORTFOLIO_NAME,
} from "@/lib/portfolio-contact";

export const Route = createFileRoute("/portfolio/contact")({
  head: () => ({ meta: [{ title: `Contact | ${PORTFOLIO_NAME}` }] }),
  component: PortfolioContact,
});

function PortfolioContact() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name.trim() || "visitor"}`);
    const body = encodeURIComponent(message.trim());
    window.location.href = `mailto:${PORTFOLIO_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <>
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="display-title mt-4 text-5xl sm:text-6xl">Get in touch</h1>
          <p className="mt-6 max-w-2xl text-sm leading-8 text-primary-foreground/70 sm:text-base">
            Reach out through Instagram or email. The form below opens your email client.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow text-muted-foreground">Channels</p>
            <h2 className="display-title mt-4 text-4xl">Contact details</h2>
            <div className="mt-6 flex flex-col gap-4 text-sm">
              <a
                href={PORTFOLIO_INSTAGRAM_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 text-foreground hover:text-accent"
              >
                <Instagram className="size-4 shrink-0" />
                <span>{PORTFOLIO_INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={`mailto:${PORTFOLIO_EMAIL}`}
                className="inline-flex items-center gap-3 text-foreground hover:text-accent"
              >
                <Mail className="size-4 shrink-0" />
                <span className="break-all">{PORTFOLIO_EMAIL}</span>
              </a>
            </div>
            <p className="mt-6 text-xs text-muted-foreground">
              Instagram and email appear across all portfolio pages.
            </p>
          </div>

          <form onSubmit={submit} className="border border-border bg-card p-6 sm:p-9">
            <h2 className="font-serif text-3xl">Send a message</h2>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Fill in the details; your email client will open with the message ready.
            </p>
            <div className="mt-8 space-y-5">
              <label className="block text-xs font-medium uppercase tracking-wider">
                Your name
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="mt-2 min-h-12 w-full border border-input bg-background px-4 text-sm font-normal normal-case tracking-normal outline-none placeholder:text-muted-foreground focus:border-accent"
                />
              </label>
              <label className="block text-xs font-medium uppercase tracking-wider">
                Message
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="mt-2 w-full resize-y border border-input bg-background p-4 text-sm font-normal normal-case leading-6 tracking-normal outline-none placeholder:text-muted-foreground focus:border-accent"
                />
              </label>
            </div>
            <button type="submit" className="mt-7 flex min-h-12 w-full items-center justify-center gap-2 bg-primary px-5 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
              Open email <ArrowUpRight className="size-4" />
            </button>
          </form>
        </div>
      </section>
    </>
  );
}