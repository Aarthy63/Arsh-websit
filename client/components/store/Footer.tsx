import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Mail, MessageCircle, Phone } from "lucide-react";

import { BrandLogo } from "@/components/store/BrandLogo";
import { buildWhatsAppUrl, CONTACT_EMAIL, CONTACT_PHONE, INSTAGRAM_HANDLE, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/enquiry";

export function StoreFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="page-shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1.15fr]">
        <div>
          <BrandLogo variant="dark" />
          <p className="mt-5 max-w-sm text-sm leading-7 text-primary-foreground/70">
            Elegant stitched and unstitched ethnic wear, with personal assistance at every step of your shopping journey.
          </p>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Useful links</h2>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
            <Link to="/" className="hover:text-gold">Home</Link>
            <Link to="/shop" className="hover:text-gold">Shop all categories</Link>
            <Link to="/lookbook" className="hover:text-gold">Model catalogue</Link>
            <Link to="/catalogue" className="hover:text-gold">Full catalogue</Link>
            <Link to="/about" className="hover:text-gold">Our story</Link>
            <Link to="/contact" className="hover:text-gold">Contact us</Link>
            <Link to="/cart" className="hover:text-gold">Cart</Link>
            <Link to="/wishlist" className="hover:text-gold">Wishlist</Link>
            <Link to="/admin/login" className="text-primary-foreground/50 hover:text-gold">
              Store admin <span className="font-mono text-[0.62rem] text-primary-foreground/35">/admin/login</span>
            </Link>
          </div>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Collections</h2>
          <div className="mt-5 flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
            <Link to="/shop" search={{ category: "stitched" }} className="hover:text-gold">Stitched collection</Link>
            <Link to="/shop" search={{ category: "unstitched" }} className="hover:text-gold">Unstitched collection</Link>
            <Link to="/shop" search={{ q: "festive" }} className="hover:text-gold">Festive edit</Link>
            <Link to="/shop" search={{ q: "new" }} className="hover:text-gold">New arrivals</Link>
          </div>
        </div>
        <div>
          <h2 className="eyebrow text-gold">Let us help you</h2>
          <p className="mt-5 text-sm leading-7 text-primary-foreground/70">
            Ask about prices, available sizes, fabric details and delivery before placing your order.
          </p>
          <div className="mt-4 flex flex-col items-start gap-3 text-sm text-primary-foreground/75">
            <a href={`tel:+${WHATSAPP_NUMBER}`} className="inline-flex items-center gap-2 hover:text-gold"><Phone className="size-4 shrink-0" /> {CONTACT_PHONE}</a>
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex max-w-full items-center gap-2 hover:text-gold"><Mail className="size-4 shrink-0" /> <span className="break-all">{CONTACT_EMAIL}</span></a>
          </div>
          <a
            href={buildWhatsAppUrl("Hello ARSH by Bushraa Sharif, I would like help choosing an outfit.")}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex items-center gap-2 border-b border-gold pb-2 text-sm text-gold"
          >
            <MessageCircle className="size-4" /> Start a WhatsApp enquiry <ArrowUpRight className="size-4" />
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex items-center gap-2 text-xs text-primary-foreground/60 transition-colors hover:text-gold"
          >
            <Instagram className="size-4" /> {INSTAGRAM_HANDLE}
          </a>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15">
        <div className="page-shell flex flex-col gap-2 py-5 text-[0.68rem] text-primary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ARSH by Bushraa Sharif. All rights reserved.</p>
          <p>Actual colours may vary slightly due to photography and screen settings.</p>
        </div>
      </div>
    </footer>
  );
}
