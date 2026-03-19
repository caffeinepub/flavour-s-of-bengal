import { useDistance } from "@/hooks/useDistance";
import { ChevronDown, MessageCircle, UtensilsCrossed } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WHATSAPP = "https://wa.me/918944835266";
const TAGLINE = "Authentic Taste of Bengal & Beyond";

function useTypewriter(text: string, speed = 55, startDelay = 800) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const start = setTimeout(() => {
      const tick = () => {
        if (i < text.length) {
          i++;
          setDisplayed(text.slice(0, i));
          timer = setTimeout(tick, speed);
        } else {
          setDone(true);
        }
      };
      tick();
    }, startDelay);
    return () => {
      clearTimeout(start);
      clearTimeout(timer);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}

const HERO_WORDS: Array<{ text: string; gold: boolean }> = [
  { text: "Flavour's", gold: false },
  { text: "Of", gold: true },
  { text: "Bengal", gold: true },
];

function DistanceBadge() {
  const { distance, status, retry } = useDistance();

  if (status === "unsupported") return null;

  const badgeStyle = {
    backgroundColor: "oklch(1 0 0 / 0.1)",
    color: "oklch(0.85 0.18 200)",
    border: "1px solid oklch(0.85 0.18 200 / 0.35)",
  };

  if (status === "loading") {
    return (
      <span
        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full motion-safe:animate-pulse"
        style={badgeStyle}
        aria-live="polite"
        aria-label="Detecting your location"
      >
        📍 Detecting location…
      </span>
    );
  }

  if (status === "success" && distance !== null) {
    return (
      <span
        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
        style={badgeStyle}
        aria-label={`${distance.toFixed(1)} km away from the restaurant`}
      >
        📍 {distance.toFixed(1)} km away
      </span>
    );
  }

  // denied or error — show retry
  return (
    <button
      type="button"
      onClick={retry}
      className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full cursor-pointer transition-opacity hover:opacity-80"
      style={badgeStyle}
      aria-label="Tap to detect your distance from the restaurant"
      data-ocid="hero.toggle"
    >
      📍 Tap to get distance
    </button>
  );
}

export default function HeroSection() {
  const { displayed, done } = useTypewriter(TAGLINE);
  const [wordsVisible, setWordsVisible] = useState(false);
  const h1Ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setWordsVisible(true), 150);
    return () => clearTimeout(timer);
  }, []);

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
        <div className="flex items-center justify-center mb-5">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: "oklch(var(--brand-gold) / 0.15)",
              border: "2px solid oklch(var(--brand-gold) / 0.5)",
            }}
          >
            <UtensilsCrossed
              size={24}
              style={{ color: "oklch(var(--brand-gold))" }}
            />
          </div>
        </div>

        <p
          className="text-xs tracking-[0.35em] uppercase font-semibold mb-3 animate-fade-in-up"
          style={{ color: "oklch(var(--brand-gold))" }}
        >
          Majhdia, West Bengal
        </p>

        {/* Staggered word hero h1 */}
        <h1
          ref={h1Ref}
          className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-tight mb-4"
          style={{ color: "#ffffff" }}
          aria-label="Flavour's Of Bengal"
        >
          {HERO_WORDS.map((wordObj, i) => (
            <span
              key={wordObj.text}
              className="inline-block overflow-hidden"
              style={{ marginRight: i < HERO_WORDS.length - 1 ? "0.28em" : 0 }}
            >
              <span
                className={`inline-block hero-word-reveal${
                  wordObj.gold ? " shimmer-gold" : ""
                }`}
                style={{
                  transitionDelay: wordsVisible ? `${0.1 + i * 0.15}s` : "0s",
                  transform: wordsVisible
                    ? "translateY(0)"
                    : "translateY(110%)",
                  opacity: wordsVisible ? 1 : 0,
                  ...(!wordObj.gold ? { color: "#ffffff" } : {}),
                }}
                aria-hidden="true"
              >
                {wordObj.text}
              </span>
            </span>
          ))}
        </h1>

        {/* Typewriter tagline */}
        <p
          className="text-sm sm:text-base lg:text-lg tracking-widest uppercase font-light mb-6"
          style={{ color: "oklch(1 0 0 / 0.7)", minHeight: "1.75rem" }}
        >
          {displayed}
          {!done && (
            <span className="typewriter-cursor" aria-hidden="true">
              |
            </span>
          )}
        </p>

        {/* Info badges */}
        <div
          className="flex flex-wrap items-center justify-center gap-3 mb-8 animate-fade-in-up"
          style={{ animationDelay: "0.25s" }}
        >
          <span
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{
              backgroundColor: "oklch(1 0 0 / 0.1)",
              color: "oklch(var(--brand-gold))",
              border: "1px solid oklch(var(--brand-gold) / 0.3)",
            }}
          >
            ⭐ 4.1 Rating (258 reviews)
          </span>
          <span
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{
              backgroundColor: "oklch(1 0 0 / 0.1)",
              color: "oklch(0.92 0 0)",
              border: "1px solid oklch(1 0 0 / 0.2)",
            }}
          >
            💰 ₹200–₹400 per person
          </span>
          <span
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
            style={{
              backgroundColor: "oklch(1 0 0 / 0.1)",
              color: "oklch(0.85 0.15 100)",
              border: "1px solid oklch(0.85 0.15 100 / 0.3)",
            }}
          >
            🟡 Opens at 12:30 PM
          </span>
          <DistanceBadge />
        </div>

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
