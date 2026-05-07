import type { MetadataRoute } from "next";
import { siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: siteName,
    description: "Private luxury tour packages and bespoke travel planning.",
    start_url: "/en",
    display: "standalone",
    background_color: "#fbf8f1",
    theme_color: "#1d2a24",
    icons: [
      {
        src: "/brand/tour-with-us-logo.png",
        sizes: "1254x1254",
        type: "image/png",
        purpose: "any"
      }
    ]
  };
}
