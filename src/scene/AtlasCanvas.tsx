"use client";

import { Stars } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { type ComponentType, useState } from "react";
import { SRGBColorSpace } from "three";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import { AdaptiveResolution } from "@/scene/AdaptiveResolution";
import { CameraDirector } from "@/scene/CameraDirector";
import { ChronicleArcs } from "@/scene/ChronicleArcs";
import { CompareLayer } from "@/scene/CompareLayer";
import { CityLayer } from "@/scene/CityLayer";
import { EarthGlobe } from "@/scene/EarthGlobe";
import { EnvironmentLayer } from "@/scene/EnvironmentLayer";
import { EventBeacons } from "@/scene/EventBeacons";
import { FigurePath } from "@/scene/FigurePath";
import { LensOverlay } from "@/scene/LensOverlay";
import { PoliticalLayer } from "@/scene/PoliticalLayer";
import { GroundLabels } from "@/scene/GroundLabels";
import { PopulationLayer } from "@/scene/PopulationLayer";
import { RegionLayer } from "@/scene/RegionLayer";
import { PosterCapture } from "@/scene/PosterCapture";
import { MiniatureStage } from "@/scene/miniatures/MiniatureStage";
import { NightLights } from "@/scene/NightLights";
import { DepthRange } from "@/scene/DepthRange";
import { ViewOffset } from "@/scene/ViewOffset";
import { IdleThrottle } from "@/scene/IdleThrottle";
import { useQuality } from "@/scene/quality";
import { useAtlasStore } from "@/store/useAtlasStore";
import { SmartLabels } from "@/scene/SmartLabels";
import { TerritoryLayer } from "@/scene/TerritoryLayer";
import { WorldLayers } from "@/scene/WorldLayers";

const LAYERS: readonly (readonly [name: string, layer: ComponentType])[] = [
  ["PoliticalLayer", PoliticalLayer],
  ["RegionLayer", RegionLayer],
  ["PopulationLayer", PopulationLayer],
  ["CompareLayer", CompareLayer],
  ["TerritoryLayer", TerritoryLayer],
  ["LensOverlay", LensOverlay],
  ["EnvironmentLayer", EnvironmentLayer],
  ["CityLayer", CityLayer],
  ["NightLights", NightLights],
  ["ChronicleArcs", ChronicleArcs],
  ["EventBeacons", EventBeacons],
  ["MiniatureStage", MiniatureStage],
  ["WorldLayers", WorldLayers],
  ["FigurePath", FigurePath],
  ["GroundLabels", GroundLabels],
  ["SmartLabels", SmartLabels],
];

function watchContext(canvas: HTMLCanvasElement): void {
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    useAtlasStore.getState().setContextLost(true);
  });
  canvas.addEventListener("webglcontextrestored", () => useAtlasStore.getState().setContextLost(false));
}

export default function AtlasCanvas() {
  const quality = useQuality();
  const [starCount] = useState(quality.stars);

  return (
    <Canvas
      flat
      className="!absolute inset-0"
      dpr={[quality.dpr[0], quality.dpr[1]]}
      camera={{ position: [0.4, 1.1, 3.4], fov: 34, near: 0.01, far: 200 }}
      gl={{ antialias: true, stencil: true, outputColorSpace: SRGBColorSpace, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
        watchContext(gl.domElement);
      }}
    >
      <color attach="background" args={["#0b0a08"]} />
      <Stars radius={60} depth={40} count={starCount} factor={2.1} saturation={0} fade speed={0.25} />
      <EarthGlobe />
      {LAYERS.map(([name, Layer]) => (
        <ErrorBoundary key={name} name={name}>
          <Layer />
        </ErrorBoundary>
      ))}
      <CameraDirector />
      <DepthRange />
      <ViewOffset />
      <IdleThrottle />
      <PosterCapture />
      <AdaptiveResolution />
    </Canvas>
  );
}
