import { useCallback, useEffect, useState } from "react";

const RESTAURANT_LAT = 23.4148;
const RESTAURANT_LNG = 88.7195;

// Fallback: straight-line estimate if routing fails
function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

/**
 * Fetch the shortest road distance (via highways) using OSRM — free, no API key needed.
 * Returns distance in km, or null if unavailable.
 */
async function fetchRoadDistanceKm(
  userLat: number,
  userLng: number,
): Promise<number | null> {
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${userLng},${userLat};${RESTAURANT_LNG},${RESTAURANT_LAT}?overview=false&steps=false`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) return null;

    const data = (await res.json()) as {
      code: string;
      routes?: Array<{ distance: number; duration: number }>;
    };

    if (data.code === "Ok" && data.routes && data.routes.length > 0) {
      // distance is in metres
      return data.routes[0].distance / 1000;
    }
    return null;
  } catch {
    return null;
  }
}

export type DistanceStatus =
  | "idle"
  | "loading"
  | "success"
  | "denied"
  | "error"
  | "unsupported";

export interface UseDistanceResult {
  distance: number | null;
  userLat: number | null;
  userLng: number | null;
  status: DistanceStatus;
  retry: () => void;
}

export const RESTAURANT_COORDS = { lat: RESTAURANT_LAT, lng: RESTAURANT_LNG };

export function useDistance(): UseDistanceResult {
  const [distance, setDistance] = useState<number | null>(null);
  const [userLat, setUserLat] = useState<number | null>(null);
  const [userLng, setUserLng] = useState<number | null>(null);
  const [status, setStatus] = useState<DistanceStatus>("idle");

  const detect = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus("unsupported");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserLat(latitude);
        setUserLng(longitude);

        // Try road distance first (follows national highways)
        const roadKm = await fetchRoadDistanceKm(latitude, longitude);

        if (roadKm !== null) {
          setDistance(roadKm);
        } else {
          // Fallback to straight-line if OSRM is unreachable
          const km = haversineKm(
            latitude,
            longitude,
            RESTAURANT_LAT,
            RESTAURANT_LNG,
          );
          setDistance(km);
        }

        setStatus("success");
      },
      (err) => {
        if (err.code === err.PERMISSION_DENIED) {
          setStatus("denied");
        } else {
          setStatus("error");
        }
      },
      { timeout: 12000, maximumAge: 60000 },
    );
  }, []);

  useEffect(() => {
    detect();
  }, [detect]);

  return { distance, userLat, userLng, status, retry: detect };
}
