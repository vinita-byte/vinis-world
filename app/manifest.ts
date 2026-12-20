import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return { name: "Vini’s World", short_name: "Vini’s World", start_url: "/", display: "standalone", background_color: "#0E1630", theme_color: "#0E1630" };
}
