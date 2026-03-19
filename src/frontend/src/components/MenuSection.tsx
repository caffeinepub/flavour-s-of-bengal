import { Skeleton } from "@/components/ui/skeleton";
import { useEffect, useState } from "react";
import type { MenuItem } from "../backend";
import { useAllMenuItems, useCategories } from "../hooks/useQueries";

const DISH_IMAGES: Record<string, string> = {
  "Chicken Biryani": "/assets/generated/chicken-biryani.dim_600x400.jpg",
  "Mutton Biryani": "/assets/generated/mutton-biryani.dim_600x400.jpg",
  "Veg Biryani": "/assets/generated/chicken-biryani.dim_600x400.jpg",
  "Butter Naan": "/assets/generated/butter-naan.dim_600x400.jpg",
  "Garlic Naan": "/assets/generated/butter-naan.dim_600x400.jpg",
  "Tandoori Roti": "/assets/generated/butter-naan.dim_600x400.jpg",
  Paratha: "/assets/generated/butter-naan.dim_600x400.jpg",
  "Mixed Fried Rice": "/assets/generated/mixed-fried-rice.dim_600x400.jpg",
  "Chicken Fried Rice": "/assets/generated/chicken-fried-rice.dim_600x400.jpg",
  "Veg Noodles": "/assets/generated/mixed-fried-rice.dim_600x400.jpg",
  "Chicken Noodles": "/assets/generated/chicken-fried-rice.dim_600x400.jpg",
  "Aloo Dum": "/assets/generated/aloo-dum.dim_600x400.jpg",
  "Dal Makhani": "/assets/generated/dal-makhani.dim_600x400.jpg",
  "Paneer Butter Masala":
    "/assets/generated/paneer-butter-masala.dim_600x400.jpg",
  "Mixed Veg Curry": "/assets/generated/aloo-dum.dim_600x400.jpg",
};

const STATIC_MENU: MenuItem[] = [
  {
    id: 1n,
    name: "Chicken Biryani",
    description:
      "Aromatic basmati rice slow-cooked with tender chicken and whole spices",
    price: 180n,
    category: "Biryani",
    isHighlight: true,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 2n,
    name: "Mutton Biryani",
    description:
      "Slow-cooked mutton with fragrant spices and saffron-infused rice",
    price: 220n,
    category: "Biryani",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 3n,
    name: "Veg Biryani",
    description:
      "Seasonal vegetables cooked with basmati rice and aromatic spices",
    price: 140n,
    category: "Biryani",
    isHighlight: false,
    isVegan: true,
    isAvailable: true,
  },
  {
    id: 4n,
    name: "Butter Naan",
    description: "Soft leavened bread baked in tandoor with butter",
    price: 30n,
    category: "Indian Breads",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 5n,
    name: "Garlic Naan",
    description: "Freshly baked naan topped with minced garlic and herbs",
    price: 40n,
    category: "Indian Breads",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 6n,
    name: "Tandoori Roti",
    description: "Whole wheat bread baked in traditional clay oven",
    price: 20n,
    category: "Indian Breads",
    isHighlight: false,
    isVegan: true,
    isAvailable: true,
  },
  {
    id: 7n,
    name: "Paratha",
    description: "Flaky whole wheat flatbread with a buttery finish",
    price: 35n,
    category: "Indian Breads",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 8n,
    name: "Mixed Fried Rice",
    description: "Wok-tossed rice with vegetables, egg, and soy sauce",
    price: 130n,
    category: "Rice & Chinese",
    isHighlight: true,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 9n,
    name: "Chicken Fried Rice",
    description: "Fragrant fried rice with succulent chicken pieces",
    price: 160n,
    category: "Rice & Chinese",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 10n,
    name: "Veg Noodles",
    description: "Stir-fried noodles with seasonal vegetables and sauces",
    price: 110n,
    category: "Rice & Chinese",
    isHighlight: false,
    isVegan: true,
    isAvailable: true,
  },
  {
    id: 11n,
    name: "Chicken Noodles",
    description: "Indo-Chinese noodles tossed with chicken and veggies",
    price: 150n,
    category: "Rice & Chinese",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 12n,
    name: "Aloo Dum",
    description: "Baby potatoes cooked in rich spiced gravy — Bengali style",
    price: 90n,
    category: "Vegan Options",
    isHighlight: false,
    isVegan: true,
    isAvailable: true,
  },
  {
    id: 13n,
    name: "Dal Makhani",
    description: "Slow-cooked black lentils in a creamy tomato base",
    price: 100n,
    category: "Vegan Options",
    isHighlight: false,
    isVegan: true,
    isAvailable: true,
  },
  {
    id: 14n,
    name: "Paneer Butter Masala",
    description: "Cottage cheese cubes in a velvety tomato-cashew sauce",
    price: 140n,
    category: "Vegan Options",
    isHighlight: false,
    isVegan: false,
    isAvailable: true,
  },
  {
    id: 15n,
    name: "Mixed Veg Curry",
    description: "Seasonal vegetables simmered in aromatic spiced gravy",
    price: 90n,
    category: "Vegan Options",
    isHighlight: false,
    isVegan: true,
    isAvailable: true,
  },
];

const STATIC_CATEGORIES = [
  "Biryani",
  "Indian Breads",
  "Rice & Chinese",
  "Vegan Options",
];

const CATEGORY_EMOJI: Record<string, string> = {
  Biryani: "🍛",
  "Indian Breads": "🫓",
  "Rice & Chinese": "🍜",
  "Vegan Options": "🌿",
};

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const dishImage = DISH_IMAGES[item.name];

  return (
    <div
      className="menu-card-enter rounded-xl overflow-hidden border transition-all hover:shadow-lg flex flex-col group"
      style={{
        borderColor: "oklch(var(--border))",
        boxShadow: "0 2px 8px oklch(0 0 0 / 0.08)",
        animationDelay: `${index * 60}ms`,
      }}
      data-ocid={`menu.item.${index + 1}`}
    >
      {/* Dish photo */}
      {dishImage && (
        <div className="relative overflow-hidden aspect-[3/2]">
          <img
            src={dishImage}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
            style={{ transform: "scale(1)" }}
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, transparent 60%, oklch(0.05 0.02 22 / 0.4))",
            }}
          />
          {item.isHighlight && (
            <span
              className="absolute top-2 left-2 text-xs px-2 py-0.5 rounded-full font-semibold shadow"
              style={{
                backgroundColor: "oklch(var(--brand-gold))",
                color: "#fff",
              }}
            >
              ⭐ Chef's Pick
            </span>
          )}
          {item.isVegan && (
            <span
              className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full font-semibold shadow"
              style={{
                backgroundColor: "oklch(var(--brand-green))",
                color: "#fff",
              }}
            >
              🌿 Vegan
            </span>
          )}
        </div>
      )}

      {/* No photo fallback stripe */}
      {!dishImage && (
        <div
          className="h-3"
          style={{
            background: item.isHighlight
              ? "oklch(var(--brand-gold))"
              : item.isVegan
                ? "oklch(var(--brand-green))"
                : "oklch(var(--brand-maroon))",
          }}
        />
      )}

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3
            className="font-display font-semibold text-base leading-snug"
            style={{ color: "oklch(var(--foreground))" }}
          >
            {item.name}
          </h3>
          <span
            className="shrink-0 font-bold text-sm px-2.5 py-1 rounded-full"
            style={
              item.isHighlight
                ? {
                    backgroundColor: "oklch(var(--brand-gold) / 0.15)",
                    color: "oklch(0.45 0.12 68)",
                  }
                : {
                    backgroundColor: "oklch(var(--brand-maroon) / 0.1)",
                    color: "oklch(var(--brand-maroon))",
                  }
            }
          >
            ₹{item.price.toString()}
          </span>
        </div>
        <p
          className="text-sm leading-relaxed"
          style={{ color: "oklch(var(--muted-foreground))" }}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
}

export default function MenuSection() {
  const { data: backendItems, isLoading: itemsLoading } = useAllMenuItems();
  const { data: backendCategories, isLoading: catsLoading } = useCategories();

  const items =
    backendItems && backendItems.length > 0 ? backendItems : STATIC_MENU;
  const categories =
    backendCategories && backendCategories.length > 0
      ? backendCategories
      : STATIC_CATEGORIES;

  const [activeTab, setActiveTab] = useState("Biryani");

  useEffect(() => {
    if (categories.length > 0) {
      setActiveTab((prev) =>
        categories.includes(prev) ? prev : categories[0],
      );
    }
  }, [categories]);

  const filtered = items.filter(
    (item) => item.category === activeTab && item.isAvailable,
  );

  return (
    <section
      id="menu"
      className="py-16 lg:py-24"
      style={{ backgroundColor: "oklch(0.98 0 0)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 reveal">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
            style={{ color: "oklch(var(--brand-gold))" }}
          >
            What We Serve
          </p>
          <h2
            className="font-display text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-maroon))" }}
          >
            Our Menu
          </h2>
          <div
            className="w-16 h-1 rounded mx-auto"
            style={{ backgroundColor: "oklch(var(--brand-gold))" }}
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8 reveal">
          {(catsLoading ? STATIC_CATEGORIES : categories).map((cat) => (
            <button
              type="button"
              key={cat}
              onClick={() => setActiveTab(cat)}
              className="px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
              style={
                activeTab === cat
                  ? {
                      backgroundColor: "oklch(var(--brand-maroon))",
                      color: "#ffffff",
                      boxShadow: "0 2px 12px oklch(var(--brand-maroon) / 0.35)",
                    }
                  : {
                      backgroundColor: "#ffffff",
                      color: "oklch(var(--foreground))",
                      border: "1px solid oklch(var(--border))",
                    }
              }
              data-ocid="menu.filter.tab"
            >
              {CATEGORY_EMOJI[cat] || ""} {cat}
            </button>
          ))}
        </div>

        {itemsLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders have no meaningful key
              <Skeleton key={i} className="h-64 rounded-xl" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16" data-ocid="menu.empty_state">
            <p style={{ color: "oklch(var(--muted-foreground))" }}>
              No items available in this category.
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item, i) => (
              <MenuCard key={item.id.toString()} item={item} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
