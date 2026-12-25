import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chronos",
    short_name: "Chronos",
    description: "An interactive atlas of world history.",
    start_url: "/",
    display: "standalone",
    background_color: "#04070b",
    theme_color: "#04070b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
