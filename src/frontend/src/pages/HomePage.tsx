import { useEffect } from "react";
import AboutSection from "../components/AboutSection";
import CTASection from "../components/CTASection";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import GallerySection from "../components/GallerySection";
import GetDistanceSection from "../components/GetDistanceSection";
import HeroSection from "../components/HeroSection";
import HighlightsSection from "../components/HighlightsSection";
import Navbar from "../components/Navbar";
import OrderSection from "../components/OrderSection";
import WhatsAppFAB from "../components/WhatsAppFAB";
import { useCart } from "../hooks/useCart";

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).classList.add("visible");
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    const elements = document.querySelectorAll(".reveal");
    for (const el of elements) {
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
}

export default function HomePage() {
  useScrollReveal();
  const { cart, addItem, removeItem, updateQuantity, clearCart, subtotal } =
    useCart();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <OrderSection
          cart={cart}
          addItem={addItem}
          removeItem={removeItem}
          updateQuantity={updateQuantity}
          clearCart={clearCart}
          subtotal={subtotal}
        />
        <HighlightsSection />
        <GallerySection />
        <ContactSection />
        <GetDistanceSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}
