import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dusun Gupit",
    short_name: "Gupit",
    description: "Portal informasi, layanan, potensi, dan kabar Dusun Gupit.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf9f3",
    theme_color: "#143d2c",
    lang: "id",
    icons: [
      { src: "/icons/gupit-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/gupit-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
