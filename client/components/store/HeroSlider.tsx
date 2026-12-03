import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { productPhoto } from "@/data/products";

const slides = [
  { photo: 4, title: "Dhoop Ombre", text: "Grey-to-brown embroidery with ARSH finishing.", slug: "dhoop-ombre-embroidered-set" },
  { photo: 8, title: "White Floral", text: "Pearl neckline and lace details on a fresh three-piece.", slug: "gulbahar-white-floral-three-piece" },
  { photo: 20, title: "Sky Blue Lace", text: "Powder blue coord set with floral dupatta.", slug: "neel-sky-blue-lace-coord-set" },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = slides[current];
  if (!slide) return null;

  return (
    <section aria-roledescription="carousel" aria-label="Featured collection" className="relative h-[min(36rem,calc(100svh-10rem))] min-h-96 overflow-hidden bg-primary text-primary-foreground sm:min-h-[26rem]">
      {slides.map((item, index) => (
        <img key={item.slug} src={productPhoto(item.photo)} alt={index === current ? `ARSH ${item.title}` : ""} aria-hidden={index !== current} className={`absolute inset-0 size-full object-cover object-top transition-opacity duration-1000 ${index === current ? "opacity-100" : "opacity-0"}`} />
      ))}
      <div className="absolute inset-0 bg-primary/35" />
      <div className="page-shell relative flex h-full items-end pb-16 sm:items-center sm:justify-end sm:pb-0">
        <div className="max-w-md sm:w-5/12" key={slide.slug}>
          <p className="text-xs uppercase">ARSH by Bushraa Sharif</p>
          <h1 className="display-title mt-3 text-4xl sm:text-5xl lg:text-6xl">{slide.title}</h1>
          <p className="mt-5 max-w-xs text-sm leading-6">{slide.text}</p>
          <Button asChild className="mt-7 h-12 rounded-none bg-card px-6 text-card-foreground hover:bg-secondary">
            <Link to="/products/$slug" params={{ slug: slide.slug }}>Shop the collection <ArrowRight /></Link>
          </Button>
        </div>
      </div>
      <Button variant="ghost" size="icon" onClick={() => setCurrent((current - 1 + slides.length) % slides.length)} aria-label="Previous featured look" className="absolute left-3 top-1/2 hidden rounded-full bg-card/80 text-card-foreground sm:inline-flex"><ArrowLeft /></Button>
      <Button variant="ghost" size="icon" onClick={() => setCurrent((current + 1) % slides.length)} aria-label="Next featured look" className="absolute right-3 top-1/2 rounded-full bg-card/80 text-card-foreground"><ArrowRight /></Button>
      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((item, index) => <Button key={item.slug} variant="ghost" onClick={() => setCurrent(index)} aria-label={`Show featured look ${index + 1}`} aria-current={index === current} className={`h-2 min-h-2 w-6 rounded-none p-0 ${index === current ? "bg-card" : "bg-card/45"}`} />)}
      </div>
    </section>
  );
}
