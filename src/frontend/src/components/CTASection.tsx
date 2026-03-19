import AnimatedHeading from "@/components/AnimatedHeading";
import { MessageCircle, Navigation } from "lucide-react";

export default function CTASection() {
  return (
    <section
      className="py-20 lg:py-28"
      style={{ backgroundColor: "oklch(var(--brand-green-dark))" }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="reveal">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-4"
            style={{ color: "oklch(var(--brand-gold))" }}
          >
            Don't Wait
          </p>
          <AnimatedHeading
            tag="h2"
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            delay={0}
          >
            Visit Us Today or Order Your Favorite Meal Now
          </AnimatedHeading>
          <p className="text-white/70 text-base mb-10 max-w-lg mx-auto">
            Open every day from 12:30 PM. Come dine with us or get a hot meal
            delivered via WhatsApp order.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://maps.google.com/?q=Majhdia,West+Bengal"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 rounded-md font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "#ffffff",
                color: "oklch(var(--brand-green-dark))",
              }}
              data-ocid="cta.primary_button"
            >
              <Navigation size={18} />
              Get Directions
            </a>
            <a
              href="https://wa.me/918944835266"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-8 py-3.5 rounded-md font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "oklch(var(--brand-gold))",
                color: "oklch(var(--brand-green-dark))",
              }}
              data-ocid="cta.secondary_button"
            >
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
