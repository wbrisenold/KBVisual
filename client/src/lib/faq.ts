import type { Thing } from "schema-dts";

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqData: Record<string, FAQItem[]> = {
  home: [
    {
      question: "How much does a portrait photographer in Orlando cost?",
      answer:
        "The Signature session is $250 for one hour and 15 edited portraits. The Legacy session is $400 for two hours and 30 edited portraits. A 25% retainer reserves your date.",
    },
    {
      question: "Where do you photograph portraits in Orlando?",
      answer:
        "Outdoor sessions run across Orlando and Central Florida, including Winter Park, Kissimmee, Sanford, Lake Mary and Altamonte Springs. Studio sessions use a rented Orlando studio, booked separately from the portrait session.",
    },
    {
      question: "How far in advance should I book a portrait session?",
      answer:
        "Send your date as early as you can. Weekend dates go first. If you decide late, ask anyway. Dates open up when people move plans, and I can often fit you in.",
    },
    {
      question: "What should I wear to my portrait session?",
      answer:
        "Bring two or three options. We choose together before the first frame. Plain colors and simple textures photograph best. For graduation and prom, the gown or suit sets the look and the rest follows it.",
    },
    {
      question: "Do you photograph graduation and prom portraits?",
      answer:
        "Yes. I photograph graduation and prom portraits, along with family, branding, couples and studio sets.",
    },
  ],
  pricing: [
    {
      question: "What's included in your photography packages?",
      answer:
        "Signature includes 15 edited portraits. Legacy includes 30. Both include posing direction, planning guidance, and high-resolution final images.",
    },
    {
      question: "Do you offer payment plans?",
      answer: "Yes. We agree on the timing before you pay. Ask me and I will lay it out plainly.",
    },
    {
      question: "Are there additional costs I should know about?",
      answer:
        "Studio rental is separate from the portrait package. Photo and video are not bundled, so video should be booked with a dedicated videographer.",
    },
  ],
};

/** Append a FAQPage node for the page when the copy for it exists. */
export function withFaqSchema(nodes: Thing[], page: string, url: string): Thing[] {
  const faq = getFaqSchema(page, url);
  return faq ? [...nodes, faq] : nodes;
}

export function getFaqSchema(page: string, url: string): Thing | null {
  const items = faqData[page];
  if (!items?.length) return null;

  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    name: "Orlando portrait photography questions",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
