import type { MetadataRoute } from "next";

/** What a browser needs to install the site to a home screen. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ramayana: a visual journey through the seven kandas",
    short_name: "Ramayana",
    description: "Valmiki’s Ramayana told through classical Indian paintings.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0908",
    theme_color: "#0a0908",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
