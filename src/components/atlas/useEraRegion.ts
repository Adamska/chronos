import { useEffect, useState } from "react";
import { type EraRegion, eraRegionAt } from "@/data/regionalEras";
import { vector3ToLonLat } from "@/geo/sphericalMath";
import { currentCamera } from "@/scene/cameraRef";

const POLL_MS = 700;

export function useEraRegion(): EraRegion {
  const [region, setRegion] = useState<EraRegion>("europe");
  useEffect(() => {
    const read = () => {
      const camera = currentCamera();
      if (camera) setRegion(eraRegionAt(vector3ToLonLat(camera.position)));
    };
    read();
    const timer = window.setInterval(read, POLL_MS);
    return () => window.clearInterval(timer);
  }, []);
  return region;
}
