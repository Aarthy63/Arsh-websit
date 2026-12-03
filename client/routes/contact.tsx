import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Instagram, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Admissions | Your Little One" },
      { name: "description", content: "Admission enquiry form, contact details and location for Your Little One." },
    ],
  }),
  component: ContactPage,
});

const programs = ["Playgroup", "Nursery", "Kindergarten", "Early Childhood", "Montessori", "Daycare"];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function ContactPage() {
  const [child, setChild] = useState("");
  const [parent, setParent] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState(programs[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function validate() {
    const e: Record<string, string> = {};
    if (!child.trim()) e.child = "Child's name is required";
    if (!parent.trim()) e.parent = "Parent's name is required";
    if (!phone.trim() || !/^\+?\d{7,15}$/.test(phone.replace(/\s/g, ""))) e.phone = "Valid phone number required";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email";
    if (!message.trim()) e.message = "Please add a short message";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;
    const text = `Admission Enquiry - Your Little One\nChild: ${child}\nParent: ${parent}\nPhone: ${phone}\nEmail: ${email}\nProgram: ${program}\nMessage: ${message}`;
    window.open(`https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(text)}`, "_blank");
    setSubmitted(true);
  }

  return (
    <>
      <section className="bg-gradient-to-br from-sky-100 via-peach to-lavender py-16 sm:py-24">
        <div className="page-shell">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow text-primary">Contact & admissions</p>
            <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">Get in touch</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              We'd love to hear from you. Fill the enquiry form or reach us directly.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <FadeIn>
            <form onSubmit={submit} className="rounded-3xl bg-card p-6 shadow-soft sm:p-8">
              <h2 className="font-serif text-2xl text-foreground">Admission enquiry form</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <Field label="Child's name" value={child} onChange={setChild} error={errors.child} />
                <Field label="Parent's name" value={parent} onChange={setParent} error={errors.parent} />
                <Field label="Phone number" value={phone} onChange={setPhone} error={errors.phone} type="tel" />
                <Field label="Email address" value={email} onChange={setEmail} error={errors.email} type="email" />
              </div>
              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Preferred program</label>
                <select
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="mt-2 min-h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none focus:border-primary"
                >
                  {programs.map((p) => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={4}
                  className="mt-2 w-full rounded-xl border border-input bg-background p-4 text-sm outline-none focus:border-primary"
                  placeholder="Tell us about your child and preferred start date"
                />
                {errors.message ? <p className="mt-1 text-xs text-destructive">{errors.message}</p> : null}
              </div>
              <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft transition hover:bg-primary/90">
                <Send className="size-4" /> Send Enquiry via WhatsApp
              </button>
              {submitted ? <p className="mt-3 text-center text-sm text-primary">Thank you! Your enquiry has been sent.</p> : null}
            </form>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-6">
              <div className="rounded-3xl bg-card p-6 shadow-soft">
                <h3 className="font-serif text-xl text-foreground">Contact information</h3>
                <div className="mt-4 space-y-3 text-sm text-muted-foreground">
                  <a href="mailto:yourlillone@gmail.com" className="flex items-center gap-3 hover:text-primary">
                    <Mail className="size-4 text-primary" /> yourlillone@gmail.com
                  </a>
                  <a href="https://www.instagram.com/yourlillone/" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary">
                    <Instagram className="size-4 text-primary" /> @yourlillone
                  </a>
                  <a href="tel:+91XXXXXXXXXX" className="flex items-center gap-3 hover:text-primary">
                    <Phone className="size-4 text-primary" /> +91 XXXXX XXXXX
                  </a>
                  <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-primary">
                    <MessageCircle className="size-4 text-primary" /> WhatsApp enquiry
                  </a>
                  <span className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> School address placeholder — to be confirmed
                  </span>
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="grid aspect-video place-items-center bg-muted text-sm text-muted-foreground">
                  Google Maps placeholder — embed map once address is confirmed
                </div>
              </div>

              <div className="rounded-3xl bg-primary p-6 text-primary-foreground shadow-soft">
                <h3 className="font-serif text-xl">Instagram</h3>
                <p className="mt-2 text-sm text-primary-foreground/80">Follow us for daily updates, activities and events.</p>
                <a href="https://www.instagram.com/yourlillone/" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground">
                  <Instagram className="size-4" /> Visit Instagram
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}

function Field({ label, value, onChange, error, type = "text" }: { label: string; value: string; onChange: (v: string) => void; error?: string; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-2 min-h-11 w-full rounded-xl border border-input bg-background px-4 text-sm outline-none focus:border-primary"
      />
      {error ? <p className="mt-1 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}