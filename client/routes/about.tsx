import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Heart, ShieldCheck, Sparkles, Sun, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Your Little One" },
      { name: "description", content: "Learn about Your Little One — our vision, mission, teaching philosophy and caring team." },
    ],
  }),
  component: AboutPage,
});

const team = [
  { name: "Lead Educator", role: "Head of Early Years", img: "https://picsum.photos/seed/teacher1/400/400" },
  { name: "Creative Teacher", role: "Arts & Activity Lead", img: "https://picsum.photos/seed/teacher2/400/400" },
  { name: "Nursery Teacher", role: "Nursery & Playgroup", img: "https://picsum.photos/seed/teacher3/400/400" },
  { name: "Care Coordinator", role: "Child Safety & Care", img: "https://picsum.photos/seed/teacher4/400/400" },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function AboutPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-sky-100 via-peach to-lavender py-16 sm:py-24">
        <div className="page-shell">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow text-primary">About us</p>
            <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">About Your Little One</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              Your Little One is a premium, child-friendly preschool created to give children a joyful, safe and stimulating start to their learning journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <FadeIn>
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <img src="https://picsum.photos/seed/about-school/720/520" alt="School" className="h-full w-full object-cover" loading="lazy" />
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="eyebrow text-primary">Our story</p>
            <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">About the school</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              We are a warm community of educators and families who believe every child deserves to be seen, heard and celebrated. Our school blends structured learning with free play, creativity and emotional support.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              [Placeholder: add school history, founding year and key milestones once confirmed by the client.]
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="page-shell grid gap-6 md:grid-cols-2">
          <FadeIn>
            <div className="rounded-3xl bg-card p-8 shadow-soft">
              <Heart className="size-8 text-primary" />
              <h2 className="mt-4 font-serif text-2xl text-foreground">Our vision</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                To nurture confident, curious and compassionate young learners who love to explore, create and grow.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-3xl bg-card p-8 shadow-soft">
              <Sparkles className="size-8 text-primary" />
              <h2 className="mt-4 font-serif text-2xl text-foreground">Our mission</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                To provide a safe, joyful and high-quality early childhood experience that supports holistic development.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-primary">Teaching philosophy</p>
            <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">How we teach</h2>
          </div>
        </FadeIn>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { icon: BookOpen, title: "Play-based learning", text: "Children learn best through hands-on play and exploration." },
            { icon: Heart, title: "Emotional safety", text: "A warm, secure space where children feel valued." },
            { icon: Users, title: "Child-centric", text: "Activities adapted to each child's pace and interests." },
            { icon: Sparkles, title: "Creativity first", text: "Arts, music and stories woven into daily learning." },
            { icon: Sun, title: "Positive routines", text: "Predictable, gentle routines that build confidence." },
            { icon: ShieldCheck, title: "Holistic growth", text: "Mind, body, social skills and emotional wellbeing." },
          ].map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08}>
              <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
                <item.icon className="size-7 text-primary" />
                <h3 className="mt-3 font-serif text-xl text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="page-shell">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-primary">Learning methodology</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">Our approach</h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                We follow an activity-based, Montessori-inspired approach that encourages independence, sensory exploration and self-paced discovery, combined with guided group learning.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-primary">Teachers & staff</p>
            <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">Meet our caring team</h2>
            <p className="mt-4 text-sm text-muted-foreground">[Placeholder: replace with real staff names, photos and qualifications.]</p>
          </div>
        </FadeIn>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <FadeIn key={m.name} delay={i * 0.1}>
              <motion.div whileHover={{ y: -6 }} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                <img src={m.img} alt={m.name} className="aspect-square w-full object-cover" loading="lazy" />
                <div className="p-4 text-center">
                  <h3 className="font-serif text-lg text-foreground">{m.name}</h3>
                  <p className="text-xs text-muted-foreground">{m.role}</p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="page-shell grid gap-6 md:grid-cols-2">
          <FadeIn>
            <div className="rounded-3xl bg-card p-8 shadow-soft">
              <ShieldCheck className="size-8 text-primary" />
              <h2 className="mt-4 font-serif text-2xl text-foreground">Child safety & care</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Safety is our top priority. We maintain secure premises, child-safe furniture, careful supervision and clear emergency procedures. [Placeholder: add specific safety measures and ratios.]
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="rounded-3xl bg-card p-8 shadow-soft">
              <Sun className="size-8 text-primary" />
              <h2 className="mt-4 font-serif text-2xl text-foreground">School environment</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Bright, airy classrooms, reading corners, play zones and outdoor areas designed to inspire curiosity and confidence in every child.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}