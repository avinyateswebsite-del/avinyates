import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/seo-config";
import GlobalFootprintClientPage from "./GlobalFootprintClientPage";

export const metadata: Metadata = {
  title: "Global Footprint | Avinyates India",
  description:
    "With three offices in India (Coimbatore, Palakkad) and the UAE (RAKEZ Free Zone, Ras Al Khaimah), Avinyates India is expanding into new markets worldwide.",
  alternates: {
    canonical: `${SITE_URL}/global-footprint`,
  },
  openGraph: {
    title: "Global Footprint | Avinyates India",
    description:
      "With three offices in India and the UAE, Avinyates India is expanding into new markets worldwide.",
    url: `${SITE_URL}/global-footprint`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/brand_logo_full.png",
        width: 1200,
        height: 630,
        alt: "Avinyates India Global Footprint",
      },
    ],
  },
};

export default function GlobalFootprintPage() {
  return <GlobalFootprintClientPage />;
}
