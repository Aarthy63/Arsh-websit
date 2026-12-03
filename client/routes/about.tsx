import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, HeartHandshake, MessageCircle, Sparkles } from "lucide-react";

import { productPhoto } from "@/data/products";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story & Approach | ARSH by Bushraa Sharif" },
      { name: "description", content: "Discover the personal, detail-first shopping approach behind ARSH by Bushraa Sharif's ethnic wear collection." },
      { property: "og:title", content: "The ARSH by Bushraa Sharif Approach" },
      { property: "og:description", content: "Elegant ethnic wear with personal assistance and real product photographs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="grid bg-primary text-primary-foreground lg:grid-cols-2">
        <div className="flex items-center px-6 py-20 sm:px-12 lg:px-[max(3rem,calc((100vw-86rem)/2))]">
          <div className="max-w-xl">
            <p className="eyebrow text-gold">Our story</p>
            <h1 className="display-title mt-4 text-5xl sm:text-6xl">Style feels better when shopping feels personal.</h1>
            <p className="mt-6 text-sm leading-8 text-primary-foreground/70 sm:text-base">ARSH by Bushraa Sharif brings elegant ethnic wear and one-to-one assistance together, so you can take your time, look closely and choose with confidence.</p>
          </div>
        </div>
        <div className="min-h-[32rem] overflow-hidden lg:min-h-[40rem]">
          <img src={productPhoto(5)} alt="Ivory floral style from ARSH by Bushraa Sharif" className="size-full object-cover object-top" />
        </div>
      </section>

      <section className="page-shell grid gap-12 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div>
          <p className="eyebrow text-muted-foreground">The ARSH approach</p>
          <h2 className="display-title mt-4 text-4xl sm:text-5xl">A considered way to discover your next outfit</h2>
        </div>
        <div className="space-y-5 text-sm leading-8 text-muted-foreground sm:text-base">
          <p>Our collection brings together stitched looks for ready-to-wear ease and unstitched selections for the freedom of a custom creation. The focus is simple: elegant colour stories, beautiful detail and a pleasant shopping experience.</p>
          <p>We present the available product photographs together on every page, because choosing an outfit online should begin with a clear look at what you love. If you would like another angle or a specific detail, you can ask us directly.</p>
          <p>There is no impersonal checkout to rush you. Build a list of favourites, send one WhatsApp enquiry, and confirm the price, available options and delivery details in a direct conversation.</p>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50">
        <div className="page-shell grid gap-10 py-16 md:grid-cols-3">
          <Value icon={<Sparkles />} title="Curated with intention" text="A focused selection of prints, embroidery and coordinated looks for everyday elegance and special occasions." />
          <Value icon={<Eye />} title="Look a little closer" text="Multiple uploaded views help you explore the outfit and its accompanying pieces before making an enquiry." />
          <Value icon={<HeartHandshake />} title="A direct conversation" text="Friendly product guidance and clear confirmation of current details, without needing to create an account." />
        </div>
      </section>

      <section className="page-shell py-20 text-center sm:py-24">
        <MessageCircle className="mx-auto size-8 text-accent" strokeWidth={1.25} />
        <h2 className="display-title mx-auto mt-5 max-w-3xl text-4xl sm:text-5xl">Find something you love, then let us help with the details.</h2>
        <Link to="/shop" className="button-gold mt-8">Explore the collection <ArrowRight className="size-4" /></Link>
      </section>
    </>
  );
}

function Value({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="text-center">
      <div className="mx-auto grid size-14 place-items-center rounded-full border border-accent text-accent-foreground [&_svg]:size-6">{icon}</div>
      <h3 className="mt-5 font-serif text-2xl">{title}</h3>
      <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-muted-foreground">{text}</p>
    </div>
  );
}
