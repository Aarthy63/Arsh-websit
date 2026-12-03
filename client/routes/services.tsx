import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Baby, BookOpen, Heart, MessageCircle, Music, PartyPopper, ShieldCheck, Sparkles, Sun, Users } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Our Services | Your Little One" },
      { name: "description", content: "Daycare, early childhood development, activity-based learning and more at Your Little One." },
    ],
  }),
  component: ServicesPage,
});

const services = [
  { icon: Baby, title: "Daycare Services", desc: "Safe, caring daycare for working parents with structured play and rest.", img: "https://picsum.photos/seed/daycare/600/400", cta: "Enquire" },
  { icon: Sparkles, title: "Early Childhood Development", desc: "Holistic cognitive, social and emotional growth programs.", img: "https://picsum.photos/seed/ecd/600/400", cta: "Learn more" },
  { icon: BookOpen, title: "Activity-Based Learning", desc: "Hands-on activities that make learning fun and memorable.", img: "https://picsum.photos/seed/abl/600/400", cta: "Learn more" },
  { icon: Heart, title: "Creative Learning", desc: "Art, music and storytelling to spark imagination.", img: "https://picsum.photos/seed/creative2/600/400", cta: "Learn more" },
  { icon: Sun, title: "Indoor & Outdoor Activities", desc: "Balanced play for motor skills and exploration.", img: "https://picsum.photos/seed/indoor/600/400", cta: "Learn more" },
  { icon: Users, title: "Social & Communication Development", desc: "Building confidence, language and friendships.", img: "https://picsum.photos/seed/social/600/400", cta: "Learn more" },
  { icon: MessageCircle, title: "Parent Engagement", desc: "Regular updates, events and family involvement.", img: "https://picsum.photos/seed/parent/600/400", cta: "Learn more" },
  { icon: PartyPopper, title: "Special Celebrations & Events", desc: "Festivals, birthdays and milestone celebrations.", img: "https://picsum.photos/seed/events/600/400", cta: "Learn more" },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-sky-100 via-peach to-lavender py-16 sm:py-24">
        <div className="page-shell">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow text-primary">Our services</p>
            <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">Services for your little one</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              Comprehensive early childhood services delivered with care, creativity and professionalism.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                <div className="relative">
                  <img src={s.img} alt={s.title} className="h-44 w-full object-cover" loading="lazy" />
                  <span className="absolute left-3 top-3 grid size-10 place-items-center rounded-xl bg-card/90 text-primary shadow-soft">
                    <s.icon className="size-5" />
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-xl text-foreground">{s.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.desc}</p>
                  <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                    {s.cta} <ShieldCheck className="size-4" />
                  </a>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-primary py-16 text-primary-foreground sm:py-20">
        <div className="page-shell text-center">
          <h2 className="font-serif text-3xl sm:text-4xl">Have questions about our services?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-primary-foreground/80">Talk to us on WhatsApp or fill the admission enquiry form.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground shadow-soft">
              WhatsApp Enquiry
            </a>
            <a href="/contact" className="rounded-full border-2 border-primary-foreground px-7 py-3 text-sm font-semibold text-primary-foreground">
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}