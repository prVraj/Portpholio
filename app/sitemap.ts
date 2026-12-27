import type { MetadataRoute } from "next";
import { seo } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${seo.url}/` }];
}
