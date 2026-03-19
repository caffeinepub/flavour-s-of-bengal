import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const WHATSAPP = "https://wa.me/918944835266";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu & Order", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
  { label: "Get Distance", href: "#getdistance" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-nav" : ""
      }`}
      style={{ backgroundColor: "oklch(var(--brand-green))" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button
            type="button"
            onClick={() => handleNav("#home")}
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold font-display"
              style={{
                backgroundColor: "oklch(var(--brand-gold))",
                color: "oklch(var(--brand-green-dark))",
              }}
            >
              F
            </div>
            <span
              className="font-display font-bold text-lg leading-tight hidden sm:block"
              style={{ color: "oklch(var(--brand-gold))" }}
            >
              Flavour's Of Bengal
            </span>
          </button>

          <nav
            className="hidden lg:flex items-center gap-6"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-sm font-medium transition-colors hover:opacity-80"
                style={{
                  color:
                    link.label === "Menu & Order"
                      ? "oklch(var(--brand-gold))"
                      : link.label === "Get Distance"
                        ? "oklch(0.85 0.12 80)"
                        : "oklch(var(--brand-gold-light) / 0.9)",
                  fontWeight:
                    link.label === "Menu & Order" ||
                    link.label === "Get Distance"
                      ? 700
                      : undefined,
                }}
                data-ocid="nav.link"
              >
                {link.label === "Menu & Order"
                  ? "🛒 Menu & Order"
                  : link.label === "Get Distance"
                    ? "📍 Get Distance"
                    : link.label}
              </button>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+918944835266"
              className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-opacity hover:opacity-80"
              style={{ color: "oklch(var(--brand-gold))" }}
              data-ocid="nav.link"
            >
              <Phone size={16} />
              +91 89448 35266
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-semibold transition-all hover:opacity-90 active:scale-95"
              style={{
                backgroundColor: "oklch(var(--brand-gold))",
                color: "oklch(var(--brand-green-dark))",
              }}
              data-ocid="nav.link"
            >
              <MessageCircle size={16} />
              Order on WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="lg:hidden p-2 rounded-md"
            style={{ color: "oklch(var(--brand-gold))" }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="nav.toggle"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="lg:hidden border-t"
          style={{
            backgroundColor: "oklch(var(--brand-green-dark))",
            borderColor: "oklch(var(--brand-gold) / 0.2)",
          }}
        >
          <nav className="flex flex-col px-4 py-4 gap-2">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNav(link.href)}
                className="text-left py-2 text-base font-medium border-b transition-opacity hover:opacity-80"
                style={{
                  color: "oklch(var(--brand-gold-light))",
                  borderColor: "oklch(var(--brand-gold) / 0.15)",
                }}
                data-ocid="nav.link"
              >
                {link.label === "Menu & Order"
                  ? "🛒 Menu & Order"
                  : link.label === "Get Distance"
                    ? "📍 Get Distance"
                    : link.label}
              </button>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 py-3 rounded-md font-semibold text-sm"
              style={{
                backgroundColor: "oklch(var(--brand-gold))",
                color: "oklch(var(--brand-green-dark))",
              }}
              data-ocid="nav.link"
            >
              <MessageCircle size={16} />
              Order on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
