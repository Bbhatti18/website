import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/hostel";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Keep bots out of the API and any private app routes if the
        // resident portal is ever hosted on this same domain.
        disallow: ["/api/", "/portal/", "/admin/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
