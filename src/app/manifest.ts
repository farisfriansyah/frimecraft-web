import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Frimecraft",
    short_name: "Frimecraft",
    description: "Frimecraft digital profile, portfolio showcase, and journal.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f2f4f6",
    theme_color: "#2f55d4",
    orientation: "portrait",
    categories: ["portfolio", "business", "design", "productivity"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
      {
        src: "/assets/img/main/hero.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
    ],
    shortcuts: [
      {
        name: "Profile",
        short_name: "Profile",
        description: "Open the public profile page",
        url: "/profile",
      },
      {
        name: "Articles",
        short_name: "Articles",
        description: "Browse published articles",
        url: "/articles",
      },
      {
        name: "Portfolios",
        short_name: "Portfolios",
        description: "Browse project portfolios",
        url: "/portfolios",
      },
    ],
  };
}
