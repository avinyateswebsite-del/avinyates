import type { Metadata } from "next";
import { SITE_CONFIG, SITE_URL } from "@/lib/seo-config";
import BrahmClientPage from "./BrahmClientPage";

export const metadata: Metadata = {
  title: "BRAHMVERSE | Aerospace, Defence & Next-Generation Clean Energy",
  description:
    "BRAHMVERSE (Explore Better) is Avinyates India's unified Space, Aerospace, Defence, and Clean Energy company — pioneering autonomous aerial platforms, precision defence, space propulsion, Green Hydrogen, Thorium SMRs, and Nuclear Fuel Cells.",
  alternates: {
    canonical: `${SITE_URL}/businesses/brahm`,
  },
  openGraph: {
    title: "BRAHMVERSE — Explore Better | Aerospace, Defence & Clean Energy",
    description:
      "Uniting sovereign aerospace platforms, precision defence systems, and next-generation clean energy (Hydrogen, Thorium SMRs, Nuclear Fuel Cells) under BRAHMVERSE by Avinyates India.",
    url: `${SITE_URL}/businesses/brahm`,
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/brands/brahm/brahm_og.jpg",
        width: 1600,
        height: 900,
        alt: "BRAHMVERSE — Explore Better | Aerospace, Defence & Energy",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BRAHMVERSE — Explore Better | Avinyates Aerospace, Defence & Energy",
    description:
      "Autonomous aerospace systems, precision defence, space propulsion, Green Hydrogen, Thorium SMRs, and Nuclear Fuel Cells.",
    images: ["/brands/brahm/brahm_og.jpg"],
  },
};

export default function BrahmPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Businesses",
        item: `${SITE_URL}/#businesses`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "BRAHMVERSE (Aerospace, Defence & Energy)",
        item: `${SITE_URL}/businesses/brahm`,
      },
    ],
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "BRAHMVERSE",
    slogan: "Explore Better",
    url: `${SITE_URL}/businesses/brahm`,
    logo: `${SITE_URL}/brands/brahm/brahmverse_logo.png`,
    parentOrganization: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_URL,
    },
    description:
      "BRAHMVERSE unites Avinyates India's Aerospace, Defence, Space Propulsion, and Next-Generation Clean Energy (Green Hydrogen, Thorium SMRs, Nuclear Fuel Cells) initiatives.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <BrahmClientPage />
    </>
  );
}

