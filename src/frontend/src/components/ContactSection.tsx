import AnimatedHeading from "@/components/AnimatedHeading";
import { useDistance } from "@/hooks/useDistance";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";

function DistanceIndicator() {
  const { distance, status, retry } = useDistance();

  if (status === "unsupported" || status === "idle") return null;

  if (status === "loading") {
    return (
      <p
        className="mt-1.5 text-xs flex items-center gap-1.5 motion-safe:animate-pulse"
        style={{ color: "oklch(0.6 0.1 200)" }}
        aria-live="polite"
      >
        <span className="inline-block w-2 h-2 rounded-full bg-current" />
        Detecting your location…
      </p>
    );
  }

  if (status === "success" && distance !== null) {
    return (
      <p
        className="mt-1.5 text-xs font-medium"
        style={{ color: "oklch(0.55 0.14 200)" }}
        aria-label={`You are ${distance.toFixed(1)} km from the restaurant`}
      >
        📍 You are {distance.toFixed(1)} km away
      </p>
    );
  }

  // denied or error
  return (
    <button
      type="button"
      onClick={retry}
      className="mt-1.5 text-xs underline underline-offset-2 cursor-pointer hover:opacity-70 transition-opacity text-left"
      style={{ color: "oklch(0.55 0.14 200)" }}
      aria-label="Enable location to see distance"
    >
      📍 Enable location for distance
    </button>
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-16 lg:py-24"
      style={{ backgroundColor: "oklch(0.98 0 0)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 reveal">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
            style={{ color: "oklch(var(--brand-gold))" }}
          >
            Find Us
          </p>
          <AnimatedHeading
            tag="h2"
            className="font-display text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-maroon))" }}
            delay={0.05}
          >
            Contact & Location
          </AnimatedHeading>
          <div
            className="w-16 h-1 rounded mx-auto"
            style={{ backgroundColor: "oklch(var(--brand-gold))" }}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map */}
          <div
            className="reveal rounded-2xl overflow-hidden shadow-md"
            style={{ height: "400px" }}
          >
            <iframe
              title="Flavour's Of Bengal Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3643!2d88.7175!3d23.4148!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f92bbc3ca8609d%3A0xc652d8fefabc9507!2sFlavour%27s%20Of%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info */}
          <div className="reveal reveal-delay-2 space-y-4">
            {[
              {
                icon: MapPin,
                label: "Address",
                content:
                  "Majhdia-Bhajanghat Rd, Adityapur, Majhdia, West Bengal 741507",
                link: "https://maps.google.com/?q=Majhdia+West+Bengal+741507",
                showDistance: true,
              },
              {
                icon: Phone,
                label: "Phone",
                content: "+91 89448 35266",
                link: "tel:+918944835266",
                showDistance: false,
              },
              {
                icon: MessageCircle,
                label: "WhatsApp",
                content: "+91 89448 35266 — Tap to chat",
                link: "https://wa.me/918944835266",
                showDistance: false,
              },
              {
                icon: Clock,
                label: "Opening Hours",
                content: "12:30 PM onwards (Every Day)",
                link: null,
                showDistance: false,
              },
            ].map(({ icon: Icon, label, content, link, showDistance }) => (
              <div
                key={label}
                className="flex gap-4 p-4 rounded-xl"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid oklch(var(--border))",
                }}
              >
                <div
                  className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center"
                  style={{
                    backgroundColor: "oklch(var(--brand-maroon) / 0.1)",
                  }}
                >
                  <Icon
                    size={18}
                    style={{ color: "oklch(var(--brand-maroon))" }}
                  />
                </div>
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider mb-0.5"
                    style={{ color: "oklch(var(--muted-foreground))" }}
                  >
                    {label}
                  </p>
                  {link ? (
                    <a
                      href={link}
                      target={link.startsWith("http") ? "_blank" : undefined}
                      rel={
                        link.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="text-sm font-medium hover:underline"
                      style={{ color: "oklch(var(--brand-maroon))" }}
                    >
                      {content}
                    </a>
                  ) : (
                    <p
                      className="text-sm"
                      style={{ color: "oklch(var(--foreground))" }}
                    >
                      {content}
                    </p>
                  )}
                  {showDistance && <DistanceIndicator />}
                </div>
              </div>
            ))}

            {/* Quick action */}
            <a
              href="https://wa.me/918944835266"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl font-semibold text-sm transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "oklch(var(--brand-green))",
                color: "#ffffff",
              }}
              data-ocid="contact.primary_button"
            >
              💬 Message Us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
