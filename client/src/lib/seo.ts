import type { Thing, Graph } from "schema-dts";

export const SITE_URL = "https://kb-visualz.com";
const BUSINESS_ID = `${SITE_URL}/#business`;
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

export function getBusinessSchema(): Thing {
  return {
    "@type": "LocalBusiness",
    "@id": BUSINESS_ID,
    name: "KB Visualz",
    description:
      "Orlando portrait photography for graduation, prom, family, branding, fashion, studio, couples, engagement, and creative sessions.",
    url: SITE_URL,
    image: DEFAULT_IMAGE,
    email: "wilkensbrisenold@gmail.com",
    founder: {
      "@type": "Person",
      "@id": `${SITE_URL}/about/#ken-brisenold`,
      name: "Ken Brisenold",
      jobTitle: "Portrait Photographer",
      description: "Military veteran and UCF graduate creating portrait photography in Orlando and Central Florida.",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Orlando",
      addressRegion: "FL",
      addressCountry: "US",
    },
    areaServed: [
      { "@type": "City", name: "Orlando" },
      { "@type": "AdministrativeArea", name: "Central Florida" },
      { "@type": "City", name: "Winter Park" },
      { "@type": "City", name: "Kissimmee" },
      { "@type": "City", name: "Sanford" },
      { "@type": "City", name: "Lake Mary" },
      { "@type": "City", name: "Altamonte Springs" },
    ],
    hasMap: "https://maps.app.goo.gl/BEkRxpxfFDjurBfG7",
    priceRange: "$250-$400",
    paymentAccepted: "Cash, credit card, bank transfer",
    currenciesAccepted: "USD",
    knowsLanguage: "en-US",
    slogan: "Orlando portrait photographer",
    sameAs: ["https://www.instagram.com/kbvisualz_/"],
    knowsAbout: [
      "Portrait photography",
      "Graduation portraits",
      "Prom portraits",
      "Family portraits",
      "Branding portraits",
      "Fashion portraits",
      "Studio portraits",
      "Creative portraits",
      "Engagement portraits",
    ],
    makesOffer: [
      {
        "@type": "Offer",
        name: "Signature Portrait Session",
        price: "250",
        priceCurrency: "USD",
        itemOffered: {
          "@type": "Service",
          name: "One-hour Orlando portrait photography session",
          serviceType: "Portrait photography",
        },
      },
      {
        "@type": "Offer",
        name: "Legacy Portrait Session",
        price: "400",
        priceCurrency: "USD",
        itemOffered: {
          "@type": "Service",
          name: "Two-hour Orlando portrait photography session",
          serviceType: "Portrait photography",
        },
      },
    ],
  };
}

export function getWebsiteSchema(): Thing {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "KB Visualz",
    url: SITE_URL,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en-US",
  };
}

export function getWebPageSchema(
  canonicalUrl: string,
  title: string,
  description: string,
  image: string,
  imageAlt: string
): Thing {
  return {
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": BUSINESS_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: image,
      caption: imageAlt,
    },
    inLanguage: "en-US",
  };
}

