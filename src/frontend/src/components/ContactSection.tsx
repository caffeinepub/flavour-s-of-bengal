import { Clock, MapPin, Phone } from "lucide-react";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-20 lg:py-28"
      style={{ backgroundColor: "oklch(0.98 0 0)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
            style={{ color: "oklch(var(--brand-gold))" }}
          >
            Find Us
          </p>
          <h2
            className="font-display text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-maroon))" }}
          >
            Contact & Location
          </h2>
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
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3642.0!2d88.545!3d23.641!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f96b6ae1a4d8b1%3A0x1234567890abcdef!2sMajhdia%2C+West+Bengal+741507!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          {/* Contact info */}
          <div className="reveal reveal-delay-2 space-y-6">
            {[
              {
                icon: MapPin,
                label: "Address",
                content:
                  "Majhdia-Bhajanghat Rd, Adityapur, Majhdia, West Bengal 741507",
                link: null,
              },
              {
                icon: Phone,
                label: "Phone",
                content: "+91 89448 35266",
                link: "tel:+918944835266",
              },
              {
                icon: Clock,
                label: "Opening Hours",
                content: "12:30 PM onwards (Every Day)",
                link: null,
              },
            ].map(({ icon: Icon, label, content, link }) => (
              <div
                key={label}
                className="flex gap-4 p-5 rounded-xl"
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
                    className="text-xs font-semibold uppercase tracking-wider mb-1"
                    style={{ color: "oklch(var(--muted-foreground))" }}
                  >
                    {label}
                  </p>
                  {link ? (
                    <a
                      href={link}
                      className="text-base font-medium hover:underline"
                      style={{ color: "oklch(var(--brand-maroon))" }}
                    >
                      {content}
                    </a>
                  ) : (
                    <p
                      className="text-base"
                      style={{ color: "oklch(var(--foreground))" }}
                    >
                      {content}
                    </p>
                  )}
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
