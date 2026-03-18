import { ChevronDown, MessageCircle, UtensilsCrossed } from "lucide-react";

const WHATSAPP = "https://wa.me/918944835266";

export default function HeroSection() {
  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.18 0.09 22) 0%, oklch(0.22 0.065 148) 50%, oklch(0.14 0.04 25) 100%)",
      }}
    >
      {/* Decorative pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 80%, oklch(var(--brand-gold)) 0%, transparent 50%), radial-gradient(circle at 80% 20%, oklch(var(--brand-crimson)) 0%, transparent 50%)",
        }}
      />

      {/* Decorative rings */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border opacity-5 pointer-events-none"
        style={{ borderColor: "oklch(var(--brand-gold))" }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full border opacity-5 pointer-events-none"
        style={{ borderColor: "oklch(var(--brand-gold))" }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-6">
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: "oklch(var(--brand-gold) / 0.15)",
              border: "2px solid oklch(var(--brand-gold) / 0.5)",
            }}
          >
            <UtensilsCrossed
              size={28}
              style={{ color: "oklch(var(--brand-gold))" }}
            />
          </div>
        </div>

        <p
          className="text-xs tracking-[0.35em] uppercase font-semibold mb-4 animate-fade-in-up"
          style={{ color: "oklch(var(--brand-gold))" }}
        >
          Majhdia, West Bengal
        </p>

        <h1
          className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl leading-tight mb-6 animate-fade-in-up"
          style={{ color: "#ffffff", animationDelay: "0.1s" }}
        >
          Flavour's
          <br />
          <span style={{ color: "oklch(var(--brand-gold))" }}>Of Bengal</span>
        </h1>

        <p
          className="text-base sm:text-lg lg:text-xl tracking-widest uppercase font-light mb-10 animate-fade-in-up"
          style={{ color: "oklch(1 0 0 / 0.75)", animationDelay: "0.2s" }}
        >
          Authentic Taste of Bengal &amp; Beyond
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <button
            type="button"
            onClick={scrollToMenu}
            className="px-8 py-3.5 rounded-md font-semibold text-base transition-all hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: "oklch(var(--brand-maroon))",
              color: "#ffffff",
              border: "2px solid oklch(var(--brand-crimson))",
            }}
            data-ocid="hero.primary_button"
          >
            View Menu
          </button>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-8 py-3.5 rounded-md font-semibold text-base transition-all hover:opacity-90 active:scale-95"
            style={{
              backgroundColor: "oklch(var(--brand-gold))",
              color: "oklch(var(--brand-green-dark))",
            }}
            data-ocid="hero.secondary_button"
          >
            <MessageCircle size={18} />
            Order Now
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={() =>
          document
            .querySelector("#about")
            ?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 hover:opacity-90 transition-opacity"
        aria-label="Scroll down"
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ color: "oklch(var(--brand-gold))" }}
        >
          Explore
        </span>
        <ChevronDown
          size={20}
          style={{ color: "oklch(var(--brand-gold))" }}
          className="animate-bounce"
        />
      </button>
    </section>
  );
}
