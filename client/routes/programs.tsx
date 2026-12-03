import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { BookOpen, Brush, Music, Sparkles, Sun, Trees, Users } from "lucide-react";

export const Route = createFileRoute("/programs")({
  head: () => ({
    meta: [
      { title: "Programs & Activities | Your Little One" },
      { name: "description", content: "Explore playgroup, nursery, kindergarten and activity-based programs at Your Little One." },
    ],
  }),
  component: ProgramsPage,
});

const programs = [
  { title: "Playgroup", age: "1.5 – 2.5 years", desc: "A gentle introduction to school life through sensory play, music and social interaction.", img: "https://picsum.photos/seed/pg/600/400" },
  { title: "Nursery", age: "2.5 – 3.5 years", desc: "Building foundations with stories, songs, art and hands-on exploration.", img: "https://picsum.photos/seed/nur/600/400" },
  { title: "Kindergarten", age: "3.5 – 5 years", desc: "School readiness: literacy, numeracy, confidence and creative thinking.", img: "https://picsum.photos/seed/kg/600/400" },
  { title: "Early Childhood Education", age: "2 – 5 years", desc: "Holistic development focusing on curiosity, communication and care.", img: "https://picsum.photos/seed/ece2/600/400" },
  { title: "Montessori-based Learning", age: "3 – 5 years", desc: "Self-paced, sensory-rich activities that build independence and focus.", img: "https://picsum.photos/seed/mont/600/400" },
];

const activities = [
  { icon: Brush, title: "Arts & Crafts", desc: "Painting, clay, collage and creative expression.", img: "https://picsum.photos/seed/arts2/500/360" },
  { icon: Music, title: "Music & Dance", desc: "Rhythm, movement and joyful musical exploration.", img: "https://picsum.photos/seed/music2/500/360" },
  { icon: Trees, title: "Sports & Outdoor", desc: "Gross motor skills, teamwork and outdoor play.", img: "https://picsum.photos/seed/sport/500/360" },
  { icon: BookOpen, title: "Story Time", desc: "Language development through stories and puppetry.", img: "https://picsum.photos/seed/story2/500/360" },
  { icon: Sparkles, title: "Creative Play", desc: "Imaginative play that builds problem solving.", img: "https://picsum.photos/seed/creative/500/360" },
  { icon: Sun, title: "Yoga & Movement", desc: "Gentle movement for body awareness and calm.", img: "https://picsum.photos/seed/yoga/500/360" },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.6, delay, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}

function ProgramsPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-sky-100 via-peach to-lavender py-16 sm:py-24">
        <div className="page-shell">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="eyebrow text-primary">Programs & activities</p>
            <h1 className="mt-3 font-serif text-4xl text-foreground sm:text-5xl">Our programs</h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              Age-appropriate programs designed to nurture curiosity, confidence and a love for learning.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-primary">Learning programs</p>
            <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">Individual program cards</h2>
          </div>
        </FadeIn>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.08}>
              <motion.div whileHover={{ y: -6 }} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                <img src={p.img} alt={p.title} className="h-48 w-full object-cover" loading="lazy" />
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-xl text-foreground">{p.title}</h3>
                    <span className="rounded-full bg-sky px-3 py-1 text-xs font-medium text-primary">{p.age}</span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{p.desc}</p>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="page-shell">
          <FadeIn>
            <div className="mx-auto max-w-2xl text-center">
              <p className="eyebrow text-primary">Activities</p>
              <h2 className="mt-3 font-serif text-3xl text-foreground sm:text-4xl">Arts, music, sports & more</h2>
            </div>
          </FadeIn>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a, i) => (
              <FadeIn key={a.title} delay={i * 0.08}>
                <motion.div whileHover={{ y: -6 }} className="overflow-hidden rounded-3xl bg-card shadow-soft">
                  <div className="relative">
                    <img src={a.img} alt={a.title} className="h-40 w-full object-cover" loading="lazy" />
                    <span className="absolute left-3 top-3 grid size-10 place-items-center rounded-xl bg-card/90 text-primary shadow-soft">
                      <a.icon className="size-5" />
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg text-foreground">{a.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{a.desc}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="page-shell py-16 sm:py-20 text-center">
        <FadeIn>
          <h2 className="font-serif text-3xl text-foreground sm:text-4xl">Ready to enrol your little one?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">Book a visit and discover the right program for your child.</p>
          <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-soft">
            WhatsApp Enquiry
          </a>
        </FadeIn>
      </section>
    </>
  );
}