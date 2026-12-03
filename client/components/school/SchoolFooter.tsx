import { Link } from "@tanstack/react-router";
import { GraduationCap, Instagram, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function SchoolFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="page-shell grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="inline-flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-2xl bg-primary-foreground/15">
              <GraduationCap className="size-5" />
            </span>
            <span className="font-serif text-xl">Your Little One</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-primary-foreground/75">
            A premium, child-friendly learning space where little minds grow with care, creativity and confidence.
          </p>
          <a
            href="https://www.instagram.com/yourlillone/"
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-accent"
          >
            <Instagram className="size-4" /> @yourlillone
          </a>
        </div>

        <div>
          <h3 className="eyebrow text-accent">Quick links</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/75">
            <Link to="/" className="hover:text-accent">Home</Link>
            <Link to="/about" className="hover:text-accent">About Us</Link>
            <Link to="/programs" className="hover:text-accent">Programs & Activities</Link>
            <Link to="/services" className="hover:text-accent">Our Services</Link>
            <Link to="/contact" className="hover:text-accent">Contact & Admissions</Link>
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-accent">Our programs</h3>
          <div className="mt-4 flex flex-col gap-2 text-sm text-primary-foreground/75">
            <span>Playgroup</span>
            <span>Nursery</span>
            <span>Kindergarten</span>
            <span>Early Childhood Education</span>
            <span>Arts & Crafts</span>
            <span>Music & Dance</span>
          </div>
        </div>

        <div>
          <h3 className="eyebrow text-accent">Contact</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-primary-foreground/75">
            <a href="mailto:yourlillone@gmail.com" className="inline-flex items-center gap-2 hover:text-accent">
              <Mail className="size-4 shrink-0" /> yourlillone@gmail.com
            </a>
            <a href="https://wa.me/91XXXXXXXXXX" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-accent">
              <MessageCircle className="size-4 shrink-0" /> WhatsApp enquiry
            </a>
            <span className="inline-flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" /> School address placeholder — to be confirmed
            </span>
            <a href="tel:+91XXXXXXXXXX" className="inline-flex items-center gap-2 hover:text-accent">
              <Phone className="size-4 shrink-0" /> +91 XXXXX XXXXX
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="page-shell flex flex-col gap-2 py-5 text-[0.68rem] text-primary-foreground/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Your Little One. All rights reserved.</p>
          <p>Visual reference: instagram.com/yourlillone</p>
        </div>
      </div>
    </footer>
  );
}