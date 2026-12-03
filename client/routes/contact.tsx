import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, MessageCircle, PackageSearch, Phone, Ruler, Shirt } from "lucide-react";

import { buildWhatsAppUrl, CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/enquiry";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Product Enquiries | ARSH by Bushraa Sharif" },
      { name: "description", content: "Ask ARSH by Bushraa Sharif about product prices, sizes, availability and delivery through a direct WhatsApp enquiry." },
      { property: "og:title", content: "Contact ARSH by Bushraa Sharif" },
      { property: "og:description", content: "Get personal assistance with outfits, availability and ordering." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [name, setName] = useState("");
  const [product, setProduct] = useState("");
  const [message, setMessage] = useState("");

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = `Hello ARSH by Bushraa Sharif, my name is ${name.trim()}.${product.trim() ? ` I am interested in ${product.trim()}.` : ""}\n\n${message.trim()}`;
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  return (
    <>
      <section className="bg-primary py-16 text-center text-primary-foreground sm:py-20">
        <p className="eyebrow text-gold">We are here to help</p>
        <h1 className="display-title mt-3 text-5xl sm:text-6xl">Let’s talk about your look</h1>
        <p className="mx-auto mt-4 max-w-xl px-5 text-sm leading-7 text-primary-foreground/65">Ask about a particular outfit or tell us what you are looking for. Your message opens directly in WhatsApp.</p>
      </section>

      <section className="page-shell grid gap-12 py-16 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="eyebrow text-muted-foreground">Personal assistance</p>
          <h2 className="display-title mt-4 text-4xl">How can we help?</h2>
          <div className="mt-6 flex flex-col items-start gap-3 text-sm">
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-3 text-foreground hover:text-accent">
              <Phone className="size-4 shrink-0" /> {CONTACT_PHONE}
            </a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex max-w-full items-center gap-3 text-foreground hover:text-accent">
              <Mail className="size-4 shrink-0" /> <span className="break-all">{CONTACT_EMAIL}</span>
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 text-foreground hover:text-accent">
              <Instagram className="size-4 shrink-0" /> {INSTAGRAM_HANDLE}
            </a>
          </div>
          <div className="mt-8 space-y-6">
            <HelpItem icon={<Shirt />} title="Product details" text="Ask for more information or an additional view of any uploaded style." />
            <HelpItem icon={<Ruler />} title="Sizes and options" text="Confirm the currently available sizes, stitching options and measurements." />
            <HelpItem icon={<PackageSearch />} title="Price and delivery" text="Get the current price, availability and delivery details before placing your order." />
          </div>
          <div className="mt-9 border-l-2 border-accent bg-secondary/50 p-5 text-sm leading-7 text-muted-foreground">
            For the quickest product enquiry, mention the product name or code shown on its page. You can also add several styles to your enquiry list and send them together.
          </div>
        </div>

        <form onSubmit={submitForm} className="border border-border bg-card p-6 shadow-soft sm:p-9">
          <div className="flex items-center gap-3">
            <MessageCircle className="size-6 text-whatsapp" />
            <h2 className="font-serif text-3xl">Start a WhatsApp enquiry</h2>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">Complete the details below and we will prepare your message. WhatsApp opens when you submit.</p>
          <div className="mt-8 space-y-5">
            <label className="block text-xs font-medium uppercase tracking-wider">Your name
              <input required value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" placeholder="Enter your name" className="mt-2 min-h-12 w-full border border-input bg-background px-4 text-sm font-normal normal-case tracking-normal outline-none placeholder:text-muted-foreground focus:border-accent" />
            </label>
            <label className="block text-xs font-medium uppercase tracking-wider">Product name or code <span className="font-normal text-muted-foreground">(optional)</span>
              <input value={product} onChange={(event) => setProduct(event.target.value)} placeholder="For example, ARSH-001" className="mt-2 min-h-12 w-full border border-input bg-background px-4 text-sm font-normal normal-case tracking-normal outline-none placeholder:text-muted-foreground focus:border-accent" />
            </label>
            <label className="block text-xs font-medium uppercase tracking-wider">Your question
              <textarea required value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Tell us what you would like to know about price, sizes, fabric or delivery." rows={5} className="mt-2 w-full resize-y border border-input bg-background p-4 text-sm font-normal normal-case leading-6 tracking-normal outline-none placeholder:text-muted-foreground focus:border-accent" />
            </label>
          </div>
          <button type="submit" className="mt-7 flex min-h-13 w-full items-center justify-center gap-2 bg-whatsapp px-5 text-xs font-semibold uppercase tracking-wider text-whatsapp-foreground">Open message in WhatsApp <ArrowUpRight className="size-4" /></button>
          <p className="mt-4 text-center text-[0.68rem] leading-5 text-muted-foreground">Submitting this form does not place an order or make a payment.</p>
        </form>
      </section>
    </>
  );
}

function HelpItem({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-4">
      <div className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground [&_svg]:size-5">{icon}</div>
      <div><h3 className="font-serif text-xl">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p></div>
    </div>
  );
}
