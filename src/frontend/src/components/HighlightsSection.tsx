import AnimatedHeading from "@/components/AnimatedHeading";

const highlights = [
  {
    emoji: "🍛",
    icon: "🏆",
    title: "Popular Dishes",
    description:
      "Our Chicken Biryani and Mixed Fried Rice are beloved favourites — aromatic, hearty, and always fresh.",
  },
  {
    emoji: "🌿",
    icon: "🌱",
    title: "Vegan-Friendly",
    description:
      "A dedicated selection of plant-based meals crafted with the same care and flavour as our classic dishes.",
  },
  {
    emoji: "✨",
    icon: "🫙",
    title: "Authentic Spices",
    description:
      "Every dish is seasoned with hand-picked spices sourced from local Bengali markets for the truest flavour.",
  },
];

export default function HighlightsSection() {
  return (
    <section
      className="py-20 lg:py-24 pb-28"
      style={{ backgroundColor: "oklch(var(--brand-green))" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <AnimatedHeading
            tag="h2"
            className="font-display text-3xl lg:text-4xl font-bold text-white mb-3"
            delay={0}
          >
            Why Choose Us?
          </AnimatedHeading>
          <p className="text-white/70 text-sm max-w-xl mx-auto leading-relaxed">
            More than just a meal — a genuine taste of Bengal.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {highlights.map((h, i) => (
            <div
              key={h.title}
              className={`reveal reveal-delay-${i + 1} rounded-2xl p-7 text-center transition-transform hover:-translate-y-1`}
              style={{
                backgroundColor: "oklch(1 0 0 / 0.08)",
                border: "1px solid oklch(1 0 0 / 0.15)",
              }}
              data-ocid={`highlights.card.${i + 1}`}
            >
              <div className="text-4xl mb-2">{h.icon}</div>
              <div className="text-2xl mb-4">{h.emoji}</div>
              <h3 className="font-display text-lg font-bold text-white mb-2">
                {h.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">
                {h.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
