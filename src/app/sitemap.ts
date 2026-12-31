import type { MetadataRoute } from "next";
import { mainNav } from "@/lib/clinic";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = mainNav
    .map((item) => item.href)
    .filter((href) => !href.includes("#"));
  return [...pages, "/book", "/privacy"].map((path) => ({
    url: new URL(path, siteUrl()).href,
  }));
}
