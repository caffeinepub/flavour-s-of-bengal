import { Award, Heart, Leaf } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text */}
          <div className="reveal">
            <p
              className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
              style={{ color: "oklch(var(--brand-gold))" }}
            >
              Our Story
            </p>
            <h2
              className="font-display text-4xl lg:text-5xl font-bold mb-6 leading-tight"
              style={{ color: "oklch(var(--brand-maroon))" }}
            >
              A Journey into
              <br />
              Bengali Traditions
            </h2>
            <div
              className="w-16 h-1 rounded mb-8"
              style={{ backgroundColor: "oklch(var(--brand-gold))" }}
            />
            <p
              className="text-base lg:text-lg leading-relaxed mb-8"
              style={{ color: "oklch(var(--foreground))" }}
            >
              Flavour's Of Bengal brings the rich taste of Bengali, Indian, and
              Indo-Chinese cuisine to Majhdia. Known for our flavorful biryani,
              delicious fried rice, and fresh vegan options, we serve food made
              with passion and authentic spices.
            </p>
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: "oklch(var(--muted-foreground))" }}
            >
              Every dish is crafted with love, using traditional recipes passed
              down through generations, combined with the freshest local
              ingredients from the heart of West Bengal.
            </p>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3">
              {[
                { icon: Award, text: "Since 2015" },
                { icon: Heart, text: "Family Recipes" },
                { icon: Leaf, text: "Fresh Ingredients" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: "oklch(var(--brand-green) / 0.08)",
                    color: "oklch(var(--brand-green))",
                    border: "1px solid oklch(var(--brand-green) / 0.2)",
                  }}
                >
                  <Icon size={14} />
                  {text}
                </div>
              ))}
            </div>
          </div>

          {/* Right: Decorative visual */}
          <div className="reveal reveal-delay-2">
            <div className="relative">
              {/* Main image placeholder with gradient */}
              <div
                className="rounded-2xl overflow-hidden aspect-[4/3] relative"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(var(--brand-maroon)) 0%, oklch(var(--brand-green)) 100%)",
                }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                  <div className="text-6xl mb-4">🍛</div>
                  <p className="font-display text-2xl font-bold text-white mb-2">
                    Authentic Bengali
                  </p>
                  <p className="text-white/70 text-sm">
                    & Indo-Chinese Cuisine
                  </p>
                </div>
              </div>

              {/* Accent card */}
              <div
                className="absolute -bottom-6 -left-6 rounded-xl px-6 py-4 shadow-xl"
                style={{
                  backgroundColor: "oklch(var(--brand-gold))",
                  color: "oklch(var(--brand-green-dark))",
                }}
              >
                <p className="font-display text-2xl font-bold">10+</p>
                <p className="text-xs font-semibold uppercase tracking-wide">
                  Years Serving
                </p>
              </div>

              {/* Spice dots decoration */}
              <div
                className="absolute -top-4 -right-4 w-24 h-24 rounded-full opacity-20"
                style={{ backgroundColor: "oklch(var(--brand-gold))" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
