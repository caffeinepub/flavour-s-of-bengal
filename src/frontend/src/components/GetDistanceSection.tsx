import AnimatedHeading from "@/components/AnimatedHeading";
import { RESTAURANT_COORDS, useDistance } from "@/hooks/useDistance";
import { MapPin, Navigation, RefreshCw } from "lucide-react";

export default function GetDistanceSection() {
  const { distance, userLat, userLng, status, retry } = useDistance();

  const mapsDirectionsUrl =
    userLat !== null && userLng !== null
      ? `https://www.google.com/maps/dir/?api=1&destination=${RESTAURANT_COORDS.lat},${RESTAURANT_COORDS.lng}&origin=${userLat},${userLng}&travelmode=driving`
      : `https://www.google.com/maps/dir/?api=1&destination=${RESTAURANT_COORDS.lat},${RESTAURANT_COORDS.lng}&travelmode=driving`;

  return (
    <section
      id="getdistance"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.22 0.08 20) 0%, oklch(0.18 0.06 25) 50%, oklch(0.14 0.04 30) 100%)",
      }}
    >
      {/* Decorative background rings */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.75 0.15 80) 0%, transparent 70%)",
          transform: "translate(30%, -30%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, oklch(0.75 0.15 80) 0%, transparent 70%)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-12 reveal">
          <p
            className="text-xs tracking-[0.35em] uppercase font-semibold mb-3"
            style={{ color: "oklch(0.75 0.15 80)" }}
          >
            Navigate To Us
          </p>
          <AnimatedHeading
            tag="h2"
            className="font-display text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "oklch(0.97 0.02 80)" }}
            delay={0.05}
          >
            Get Distance
          </AnimatedHeading>
          <div
            className="w-16 h-1 rounded mx-auto mb-4"
            style={{ backgroundColor: "oklch(0.75 0.15 80)" }}
          />
          <p
            className="text-sm max-w-md mx-auto"
            style={{ color: "oklch(0.75 0.04 30)" }}
          >
            Find the shortest road distance from your current location to our
            restaurant via national highways.
          </p>
        </div>

        {/* Main card */}
        <div
          className="reveal max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl"
          style={{ border: "1px solid oklch(0.75 0.15 80 / 0.2)" }}
        >
          <div className="grid lg:grid-cols-2">
            {/* Left — Restaurant Info */}
            <div
              className="p-8 lg:p-10"
              style={{
                background:
                  "linear-gradient(160deg, oklch(0.28 0.06 20) 0%, oklch(0.24 0.05 22) 100%)",
                borderRight: "1px solid oklch(0.75 0.15 80 / 0.12)",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: "oklch(0.75 0.15 80 / 0.2)" }}
                >
                  <MapPin size={22} style={{ color: "oklch(0.75 0.15 80)" }} />
                </div>
                <div>
                  <p
                    className="text-xs uppercase tracking-widest font-semibold"
                    style={{ color: "oklch(0.75 0.15 80)" }}
                  >
                    Restaurant
                  </p>
                  <p
                    className="font-display font-bold text-lg leading-tight"
                    style={{ color: "oklch(0.97 0.02 80)" }}
                  >
                    Flavour's Of Bengal
                  </p>
                </div>
              </div>

              <div
                className="p-4 rounded-xl mb-6"
                style={{ backgroundColor: "oklch(0.75 0.15 80 / 0.08)" }}
              >
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "oklch(0.82 0.03 30)" }}
                >
                  📍 Majhdia-Bhajanghat Rd, Adityapur,
                  <br />
                  Majhdia, West Bengal 741507
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span style={{ color: "oklch(0.75 0.15 80)" }}>🕐</span>
                  <span
                    className="text-sm"
                    style={{ color: "oklch(0.75 0.04 30)" }}
                  >
                    Opens at 12:30 PM daily
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span style={{ color: "oklch(0.75 0.15 80)" }}>⭐</span>
                  <span
                    className="text-sm"
                    style={{ color: "oklch(0.75 0.04 30)" }}
                  >
                    4.1 Rating · 258 Reviews
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span style={{ color: "oklch(0.75 0.15 80)" }}>💰</span>
                  <span
                    className="text-sm"
                    style={{ color: "oklch(0.75 0.04 30)" }}
                  >
                    ₹200–₹400 per person
                  </span>
                </div>
              </div>
            </div>

            {/* Right — Distance Result */}
            <div
              className="p-8 lg:p-10 flex flex-col items-center justify-center text-center"
              style={{
                background:
                  "linear-gradient(160deg, oklch(0.20 0.05 22) 0%, oklch(0.16 0.04 25) 100%)",
              }}
            >
              {/* IDLE */}
              {status === "idle" && (
                <div className="space-y-4">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto"
                    style={{ backgroundColor: "oklch(0.75 0.15 80 / 0.15)" }}
                  >
                    <Navigation
                      size={32}
                      style={{ color: "oklch(0.75 0.15 80)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="font-display text-xl font-bold mb-1"
                      style={{ color: "oklch(0.97 0.02 80)" }}
                    >
                      Find My Distance
                    </p>
                    <p
                      className="text-sm mb-5"
                      style={{ color: "oklch(0.65 0.04 30)" }}
                    >
                      Tap below to detect your location
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={retry}
                    className="flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95 mx-auto"
                    style={{
                      backgroundColor: "oklch(0.75 0.15 80)",
                      color: "oklch(0.15 0.04 25)",
                    }}
                    data-ocid="getdistance.primary_button"
                  >
                    <MapPin size={18} />📍 Find My Distance
                  </button>
                </div>
              )}

              {/* LOADING */}
              {status === "loading" && (
                <div
                  className="space-y-4"
                  aria-live="polite"
                  data-ocid="getdistance.loading_state"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto motion-safe:animate-spin"
                    style={{
                      border: "3px solid oklch(0.75 0.15 80 / 0.2)",
                      borderTopColor: "oklch(0.75 0.15 80)",
                    }}
                  />
                  <p
                    className="font-semibold"
                    style={{ color: "oklch(0.75 0.15 80)" }}
                  >
                    Detecting your location…
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "oklch(0.55 0.04 30)" }}
                  >
                    Calculating shortest road distance
                  </p>
                </div>
              )}

              {/* SUCCESS */}
              {status === "success" && distance !== null && (
                <div
                  className="space-y-5"
                  aria-live="polite"
                  data-ocid="getdistance.success_state"
                >
                  <div>
                    <p
                      className="text-xs uppercase tracking-widest font-semibold mb-1"
                      style={{ color: "oklch(0.75 0.15 80)" }}
                    >
                      Shortest Road Distance
                    </p>
                    <p
                      className="font-display font-bold leading-none"
                      style={{
                        fontSize: "clamp(3rem, 8vw, 5rem)",
                        color: "oklch(0.97 0.02 80)",
                      }}
                    >
                      {distance.toFixed(1)}
                      <span
                        className="text-2xl ml-1 font-semibold"
                        style={{ color: "oklch(0.75 0.15 80)" }}
                      >
                        km
                      </span>
                    </p>
                    <p
                      className="text-sm mt-1"
                      style={{ color: "oklch(0.65 0.04 30)" }}
                    >
                      via national highways
                    </p>
                  </div>

                  <a
                    href={mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-4 rounded-2xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95"
                    style={{
                      backgroundColor: "oklch(0.52 0.17 145)",
                      color: "#ffffff",
                    }}
                    data-ocid="getdistance.primary_button"
                  >
                    <Navigation size={18} />
                    Open Google Maps Directions
                  </a>

                  <button
                    type="button"
                    onClick={retry}
                    className="flex items-center gap-1.5 text-xs underline underline-offset-2 hover:opacity-70 transition-opacity mx-auto"
                    style={{ color: "oklch(0.55 0.04 30)" }}
                    data-ocid="getdistance.secondary_button"
                  >
                    <RefreshCw size={12} />
                    Recalculate
                  </button>
                </div>
              )}

              {/* DENIED / ERROR / UNSUPPORTED */}
              {(status === "denied" ||
                status === "error" ||
                status === "unsupported") && (
                <div
                  className="space-y-4"
                  aria-live="polite"
                  data-ocid="getdistance.error_state"
                >
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto text-3xl"
                    style={{ backgroundColor: "oklch(0.35 0.1 25)" }}
                  >
                    ❌
                  </div>
                  <div>
                    <p
                      className="font-semibold mb-1"
                      style={{ color: "oklch(0.85 0.08 25)" }}
                    >
                      {status === "denied"
                        ? "Location Access Denied"
                        : status === "unsupported"
                          ? "Location Not Supported"
                          : "Could Not Detect Location"}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.55 0.04 30)" }}
                    >
                      {status === "denied"
                        ? "Please allow location access in your browser settings and try again."
                        : status === "unsupported"
                          ? "Your browser does not support location services."
                          : "Something went wrong. Please try again."}
                    </p>
                  </div>
                  {status !== "unsupported" && (
                    <button
                      type="button"
                      onClick={retry}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90 active:scale-95 mx-auto"
                      style={{
                        backgroundColor: "oklch(0.75 0.15 80 / 0.15)",
                        color: "oklch(0.75 0.15 80)",
                        border: "1px solid oklch(0.75 0.15 80 / 0.3)",
                      }}
                      data-ocid="getdistance.secondary_button"
                    >
                      <RefreshCw size={16} />
                      Try Again
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
