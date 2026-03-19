import AnimatedHeading from "@/components/AnimatedHeading";

const galleryImages = [
  {
    src: "/assets/generated/chicken-biryani.dim_600x400.jpg",
    alt: "Aromatic Chicken Biryani",
  },
  {
    src: "/assets/generated/mutton-biryani.dim_600x400.jpg",
    alt: "Rich Mutton Biryani",
  },
  {
    src: "/assets/generated/butter-naan.dim_600x400.jpg",
    alt: "Fresh Butter Naan",
  },
  {
    src: "/assets/generated/mixed-fried-rice.dim_600x400.jpg",
    alt: "Mixed Fried Rice",
  },
  {
    src: "/assets/generated/paneer-butter-masala.dim_600x400.jpg",
    alt: "Paneer Butter Masala",
  },
  {
    src: "/assets/generated/dal-makhani.dim_600x400.jpg",
    alt: "Creamy Dal Makhani",
  },
  {
    src: "/assets/generated/aloo-dum.dim_600x400.jpg",
    alt: "Bengali Aloo Dum",
  },
  {
    src: "/assets/generated/chicken-fried-rice.dim_600x400.jpg",
    alt: "Chicken Fried Rice",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 reveal">
          <p
            className="text-xs tracking-[0.3em] uppercase font-semibold mb-3"
            style={{ color: "oklch(var(--brand-gold))" }}
          >
            Visual Feast
          </p>
          <AnimatedHeading
            tag="h2"
            className="font-display text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "oklch(var(--brand-maroon))" }}
            delay={0.05}
          >
            Our Gallery
          </AnimatedHeading>
          <div
            className="w-16 h-1 rounded mx-auto"
            style={{ backgroundColor: "oklch(var(--brand-gold))" }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, i) => (
            <div
              key={img.alt}
              className={`reveal reveal-delay-${(i % 3) + 1} group relative overflow-hidden rounded-xl aspect-[4/3] bg-gray-100`}
              data-ocid={`gallery.item.${i + 1}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.1 0.05 22 / 0.8), transparent)",
                }}
              >
                <p className="text-white text-sm font-medium">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
