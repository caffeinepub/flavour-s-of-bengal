import { useState } from "react";
import type { MenuItem } from "../backend";
import type { CartItem } from "../hooks/useCart";
import { useAllMenuItems } from "../hooks/useQueries";

const RESTAURANT_WHATSAPP = "918944835266";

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

const CATEGORIES = [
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

interface Props {
  cart: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
}

function buildWhatsAppMessage(
  cart: CartItem[],
  subtotal: number,
  locationText: string,
): string {
  const lines = [
    "Hi, I want to order:",
    "",
    ...cart.map(
      (item) =>
        `${item.quantity}x ${item.name} – ₹${item.price * item.quantity}`,
    ),
    "",
    `Total: ₹${subtotal}`,
    "",
    locationText,
  ];
  return lines.join("\n");
}

export default function OrderSection({
  cart,
  addItem,
  removeItem,
  updateQuantity,
  clearCart,
  subtotal,
}: Props) {
  const { data: backendItems } = useAllMenuItems();
  const items =
    backendItems && backendItems.length > 0 ? backendItems : STATIC_MENU;

  const [activeTab, setActiveTab] = useState("Biryani");
  const [placing, setPlacing] = useState(false);
  const [locationStatus, setLocationStatus] = useState<
    "idle" | "fetching" | "done" | "denied"
  >("idle");
  const [showSuccess, setShowSuccess] = useState(false);

  const filtered = items.filter(
    (item) => item.category === activeTab && item.isAvailable,
  );

  const getCartQty = (id: bigint) => {
    const found = cart.find((c) => c.id === id.toString());
    return found ? found.quantity : 0;
  };

  const handleAddItem = (item: MenuItem) => {
    addItem({
      id: item.id.toString(),
      name: item.name,
      price: Number(item.price),
      category: item.category,
    });
  };

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;
    setPlacing(true);
    setLocationStatus("fetching");

    const sendOrder = (locationText: string) => {
      const message = buildWhatsAppMessage(cart, subtotal, locationText);
      const encoded = encodeURIComponent(message);
      window.open(
        `https://wa.me/${RESTAURANT_WHATSAPP}?text=${encoded}`,
        "_blank",
      );
      setPlacing(false);
      setLocationStatus("idle");
      setShowSuccess(true);
      clearCart();
      setTimeout(() => setShowSuccess(false), 5000);
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocationStatus("done");
          const { latitude, longitude } = pos.coords;
          const locationText = `📍 My location: https://maps.google.com/?q=${latitude},${longitude}`;
          sendOrder(locationText);
        },
        () => {
          setLocationStatus("denied");
          sendOrder("📍 Location: Not shared");
        },
        { timeout: 8000 },
      );
    } else {
      sendOrder("📍 Location: Not available");
    }
  };

  const totalItems = cart.reduce((s, c) => s + c.quantity, 0);

  return (
    <section
      id="menu"
      className="py-16 lg:py-24"
      style={{ backgroundColor: "oklch(0.97 0.008 40)" }}
    >
      {/* Hidden anchor so #order links also scroll here */}
      <span id="order" style={{ position: "absolute", top: 0 }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 reveal">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
            style={{ color: "oklch(var(--brand-gold))" }}
          >
            Browse &amp; Order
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
          <p
            className="mt-3 text-sm"
            style={{ color: "oklch(var(--muted-foreground))" }}
          >
            Pick your favourites and place your order directly via WhatsApp
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left: Menu Selector */}
          <div className="lg:col-span-2">
            {/* Category Tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {CATEGORIES.map((cat) => (
                <button
                  type="button"
                  key={cat}
                  onClick={() => setActiveTab(cat)}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
                  style={
                    activeTab === cat
                      ? {
                          backgroundColor: "oklch(var(--brand-maroon))",
                          color: "#fff",
                          boxShadow:
                            "0 2px 12px oklch(var(--brand-maroon) / 0.35)",
                        }
                      : {
                          backgroundColor: "#fff",
                          color: "oklch(var(--foreground))",
                          border: "1px solid oklch(var(--border))",
                        }
                  }
                >
                  {CATEGORY_EMOJI[cat]} {cat}
                </button>
              ))}
            </div>

            {/* Items Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {filtered.map((item) => {
                const qty = getCartQty(item.id);
                const image = DISH_IMAGES[item.name];
                return (
                  <div
                    key={item.id.toString()}
                    className="bg-white rounded-xl overflow-hidden border flex flex-col group"
                    style={{
                      borderColor: "oklch(var(--border))",
                      boxShadow: "0 2px 10px oklch(0 0 0 / 0.07)",
                    }}
                  >
                    {image && (
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={image}
                          alt={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-4 flex flex-col gap-2 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4
                            className="font-semibold text-sm leading-snug"
                            style={{ color: "oklch(var(--foreground))" }}
                          >
                            {item.name}
                          </h4>
                          <div className="flex gap-1 mt-0.5">
                            {item.isHighlight && (
                              <span
                                className="text-xs px-1.5 py-0.5 rounded-full"
                                style={{
                                  backgroundColor:
                                    "oklch(var(--brand-gold) / 0.15)",
                                  color: "oklch(0.45 0.12 68)",
                                }}
                              >
                                ⭐ Chef's Pick
                              </span>
                            )}
                            {item.isVegan && (
                              <span
                                className="text-xs px-1.5 py-0.5 rounded-full"
                                style={{
                                  backgroundColor:
                                    "oklch(var(--brand-green) / 0.15)",
                                  color: "oklch(var(--brand-green))",
                                }}
                              >
                                🌿 Vegan
                              </span>
                            )}
                          </div>
                        </div>
                        <span
                          className="font-bold text-sm shrink-0"
                          style={{ color: "oklch(var(--brand-maroon))" }}
                        >
                          ₹{item.price.toString()}
                        </span>
                      </div>

                      {/* Quantity control — always visible */}
                      <div className="mt-auto pt-2">
                        <div
                          className="flex items-center justify-between rounded-lg overflow-hidden border transition-all"
                          style={{
                            borderColor:
                              qty > 0
                                ? "oklch(var(--brand-maroon))"
                                : "oklch(var(--border))",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              qty > 0
                                ? updateQuantity(item.id.toString(), qty - 1)
                                : undefined
                            }
                            disabled={qty === 0}
                            className="w-10 h-9 text-lg font-bold transition-colors"
                            style={
                              qty > 0
                                ? {
                                    backgroundColor:
                                      "oklch(var(--brand-maroon))",
                                    color: "#fff",
                                  }
                                : {
                                    backgroundColor: "oklch(0.94 0 0)",
                                    color: "oklch(0.65 0 0)",
                                    cursor: "not-allowed",
                                  }
                            }
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>
                          <span
                            className="flex-1 text-center font-bold text-sm"
                            style={{
                              color:
                                qty > 0
                                  ? "oklch(var(--brand-maroon))"
                                  : "oklch(0.55 0 0)",
                            }}
                          >
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              if (qty === 0) {
                                handleAddItem(item);
                              } else {
                                updateQuantity(item.id.toString(), qty + 1);
                              }
                            }}
                            className="w-10 h-9 text-lg font-bold transition-colors hover:opacity-80"
                            style={{
                              backgroundColor: "oklch(var(--brand-maroon))",
                              color: "#fff",
                            }}
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Bill Summary */}
          <div className="lg:col-span-1">
            <div
              className="sticky top-24 bg-white rounded-2xl shadow-md border overflow-hidden"
              style={{ borderColor: "oklch(var(--border))" }}
            >
              {/* Bill Header */}
              <div
                className="px-5 py-4 border-b"
                style={{
                  borderColor: "oklch(var(--border))",
                  backgroundColor: "oklch(var(--brand-maroon))",
                }}
              >
                <h3 className="font-display font-bold text-lg text-white">
                  🧾 Your Order
                </h3>
                <p
                  className="text-xs mt-0.5"
                  style={{ color: "oklch(0.9 0.02 22)" }}
                >
                  {totalItems === 0
                    ? "Add items to start your order"
                    : `${totalItems} item${totalItems > 1 ? "s" : ""} selected`}
                </p>
              </div>

              {/* Items List or Empty State */}
              <div className="px-5 py-4 min-h-[120px]">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-6 text-center gap-2">
                    <span className="text-3xl">🛒</span>
                    <p
                      className="text-sm font-medium"
                      style={{ color: "oklch(var(--foreground))" }}
                    >
                      Add items to start your order
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(var(--muted-foreground))" }}
                    >
                      Total: ₹0
                    </p>
                  </div>
                ) : (
                  <ul
                    className="divide-y"
                    style={{ borderColor: "oklch(var(--border))" }}
                  >
                    {cart.map((item) => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3"
                      >
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-sm font-medium truncate"
                            style={{ color: "oklch(var(--foreground))" }}
                          >
                            {item.name}
                          </p>
                          <p
                            className="text-xs"
                            style={{ color: "oklch(var(--muted-foreground))" }}
                          >
                            ₹{item.price} × {item.quantity}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <span
                            className="font-semibold text-sm"
                            style={{ color: "oklch(var(--brand-maroon))" }}
                          >
                            ₹{item.price * item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            className="ml-1 w-6 h-6 flex items-center justify-center rounded-full text-xs hover:opacity-80 transition-opacity"
                            style={{
                              backgroundColor: "oklch(0.92 0.01 22)",
                              color: "oklch(var(--muted-foreground))",
                            }}
                            title="Remove"
                          >
                            ✕
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Bill Summary */}
              {cart.length > 0 && (
                <div
                  className="px-5 pb-2 border-t"
                  style={{ borderColor: "oklch(var(--border))" }}
                >
                  <div className="flex justify-between py-3">
                    <span
                      className="text-sm"
                      style={{ color: "oklch(var(--muted-foreground))" }}
                    >
                      Subtotal
                    </span>
                    <span
                      className="font-semibold"
                      style={{ color: "oklch(var(--foreground))" }}
                    >
                      ₹{subtotal}
                    </span>
                  </div>
                  <div
                    className="flex justify-between py-2 border-t"
                    style={{ borderColor: "oklch(var(--border))" }}
                  >
                    <span
                      className="text-sm"
                      style={{ color: "oklch(var(--muted-foreground))" }}
                    >
                      Delivery
                    </span>
                    <span
                      className="text-sm font-medium"
                      style={{ color: "oklch(var(--brand-green))" }}
                    >
                      Discuss on WhatsApp
                    </span>
                  </div>
                  <div
                    className="flex justify-between py-3 border-t font-bold"
                    style={{ borderColor: "oklch(var(--border))" }}
                  >
                    <span style={{ color: "oklch(var(--foreground))" }}>
                      Total
                    </span>
                    <span style={{ color: "oklch(var(--brand-maroon))" }}>
                      ₹{subtotal}
                    </span>
                  </div>
                </div>
              )}

              {/* Location note */}
              {cart.length > 0 && (
                <div
                  className="mx-5 mb-4 rounded-lg px-3 py-2 text-xs"
                  style={{
                    backgroundColor: "oklch(0.96 0.01 200)",
                    color: "oklch(0.35 0.04 200)",
                  }}
                >
                  📍 Your location will be shared with the restaurant to assist
                  with delivery.
                </div>
              )}

              {/* Place Order Button */}
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={cart.length === 0 || placing}
                  className="w-full py-3.5 rounded-xl font-bold text-base transition-all flex items-center justify-center gap-2"
                  style={
                    cart.length > 0 && !placing
                      ? {
                          backgroundColor: "#25D366",
                          color: "#fff",
                          boxShadow: "0 4px 14px rgba(37,211,102,0.35)",
                        }
                      : {
                          backgroundColor: "oklch(0.88 0 0)",
                          color: "oklch(0.55 0 0)",
                          cursor: "not-allowed",
                        }
                  }
                >
                  {placing ? (
                    <>
                      <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      {locationStatus === "fetching"
                        ? "Getting location..."
                        : "Sending..."}
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        role="img"
                        aria-label="WhatsApp"
                      >
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      {cart.length === 0
                        ? "Add items to order"
                        : "Place Order via WhatsApp"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Success Toast */}
        {showSuccess && (
          <div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 text-white font-semibold text-sm"
            style={{ backgroundColor: "#25D366" }}
          >
            <svg
              className="w-5 h-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              role="img"
              aria-label="WhatsApp"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order sent to WhatsApp! We'll confirm shortly.
          </div>
        )}
      </div>
    </section>
  );
}
