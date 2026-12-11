import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Salon Pachinko Warszawa",
    short_name: "Pachinko",
    description: "Pachinko jako czysta rozrywka: stała cena za czas gry, bez stawek i bez wygranych.",
    start_url: "/",
    display: "standalone",
    background_color: "#0d1120",
    theme_color: "#0d1120",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
