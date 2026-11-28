import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

const routes = [
  "",
  "/about",
  "/services",
  "/services/food-delivery",
  "/services/parcel-delivery",
  "/services/medical-delivery",
  "/services/cold-chain",
  "/services/dry-delivery",
  "/compliance",
  "/consumer-rights",
  "/complaints",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === "" || route === "/services" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.6,
  }));
}
