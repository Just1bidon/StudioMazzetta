import type { Metadata } from "next";

export const SITE_URL = "https://studio-mazzetta.fr";
export const SITE_NAME = "Studio Mazzetta";

export const HOME_TITLE = "Studio Mazzetta | Location de vacances à Porto-Vecchio";
export const HOME_DESCRIPTION =
  "Studio 3 étoiles de 32 m² avec grande terrasse, à 1 km du centre de Porto-Vecchio. Climatisation, wifi, garage et plages mythiques à quelques minutes.";

// Image de partage (1200 × 630) : public/og-studio-mazzetta.jpg
export const OG_IMAGE = {
  url: "/og-studio-mazzetta.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "La terrasse du Studio Mazzetta à Porto-Vecchio, avec vue sur la montagne",
};

// Partie commune à toutes les pages. Next remplace l'objet openGraph entier
// quand une page en définit un : il faut donc le ré-étaler à chaque fois.
export const openGraphBase = {
  type: "website",
  locale: "fr_FR",
  siteName: SITE_NAME,
  images: [OG_IMAGE],
} satisfies Metadata["openGraph"];

type PageSeo = {
  title: string | { absolute: string };
  description: string;
  path: "/" | `/${string}`;
};

// Métadonnées d'une page : titre, description, URL canonique et og:url.
// og:title, og:description et les balises twitter:* sont déduits par Next.
export function pageMetadata({ title, description, path }: PageSeo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...openGraphBase, url: path },
  };
}

// Données structurées schema.org : uniquement des informations affichées sur le site.
export const lodgingJsonLd = {
  "@context": "https://schema.org",
  "@type": "LodgingBusiness",
  "@id": `${SITE_URL}/#studio`,
  name: SITE_NAME,
  description: HOME_DESCRIPTION,
  url: SITE_URL,
  image: `${SITE_URL}${OG_IMAGE.url}`,
  telephone: "+33622543281",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Porto-Vecchio",
    addressRegion: "Corse-du-Sud",
    addressCountry: "FR",
  },
  starRating: { "@type": "Rating", ratingValue: 3 },
  amenityFeature: [
    "Wifi",
    "Climatisation",
    "Terrasse",
    "Cuisine équipée",
    "Lave-linge",
    "Télévision",
    "Parking gratuit en garage",
    "Espace de travail",
    "Vue sur la montagne",
  ].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  containsPlace: {
    "@type": "Accommodation",
    floorSize: { "@type": "QuantitativeValue", value: 32, unitCode: "MTK" },
    occupancy: { "@type": "QuantitativeValue", maxValue: 2 },
  },
  sameAs: ["https://www.airbnb.fr/rooms/560810265883629716"],
};
