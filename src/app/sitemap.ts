import type { MetadataRoute } from "next";
import { mainNav } from "@/lib/clinic";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...mainNav.map((item) => item.href), "/book", "/privacy"].map(
    (path) => ({ url: new URL(path, siteUrl()).href }),
  );
}
