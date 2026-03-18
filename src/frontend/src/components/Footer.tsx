import { Clock, MapPin, Phone } from "lucide-react";

const year = new Date().getFullYear();
const hostname = typeof window !== "undefined" ? window.location.hostname : "";
const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Admin Panel", href: "/admin" },
];

export default function Footer() {
  const handleNav = (href: string) => {
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = href;
    }
  };

  return (
    <footer style={{ backgroundColor: "oklch(var(--brand-green-dark))" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm"
                style={{
                  backgroundColor: "oklch(var(--brand-gold))",
                  color: "oklch(var(--brand-green-dark))",
                }}
              >
                F
              </div>
              <span
                className="font-display font-bold text-lg"
                style={{ color: "oklch(var(--brand-gold))" }}
              >
                Flavour's Of Bengal
              </span>
            </div>
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "oklch(1 0 0 / 0.65)" }}
            >
              Authentic Taste of Bengal &amp; Beyond. Serving the finest
              Bengali, Indian, and Indo-Chinese cuisine in Majhdia.
            </p>
            <a
              href="https://wa.me/918944835266"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold"
              style={{
                backgroundColor: "oklch(var(--brand-gold))",
                color: "oklch(var(--brand-green-dark))",
              }}
            >
              💬 Order on WhatsApp
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wider mb-5"
              style={{ color: "oklch(var(--brand-gold))" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.href)}
                    className="text-sm transition-opacity hover:opacity-80 text-left"
                    style={{ color: "oklch(1 0 0 / 0.7)" }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="font-semibold text-sm uppercase tracking-wider mb-5"
              style={{ color: "oklch(var(--brand-gold))" }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin
                  size={16}
                  className="shrink-0 mt-0.5"
                  style={{ color: "oklch(var(--brand-gold))" }}
                />
                <span
                  className="text-sm"
                  style={{ color: "oklch(1 0 0 / 0.7)" }}
                >
                  Majhdia-Bhajanghat Rd, Adityapur,
                  <br />
                  Majhdia, West Bengal 741507
                </span>
              </li>
              <li className="flex gap-3">
                <Phone
                  size={16}
                  className="shrink-0"
                  style={{ color: "oklch(var(--brand-gold))" }}
                />
                <a
                  href="tel:+918944835266"
                  className="text-sm hover:underline"
                  style={{ color: "oklch(1 0 0 / 0.7)" }}
                >
                  +91 89448 35266
                </a>
              </li>
              <li className="flex gap-3">
                <Clock
                  size={16}
                  className="shrink-0"
                  style={{ color: "oklch(var(--brand-gold))" }}
                />
                <span
                  className="text-sm"
                  style={{ color: "oklch(1 0 0 / 0.7)" }}
                >
                  12:30 PM onwards (Every Day)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{
            borderTop: "1px solid oklch(1 0 0 / 0.12)",
            color: "oklch(1 0 0 / 0.5)",
          }}
        >
          <p>© {year} Flavour's Of Bengal. All rights reserved.</p>
          <p>
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:opacity-80"
              style={{ color: "oklch(var(--brand-gold))" }}
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
