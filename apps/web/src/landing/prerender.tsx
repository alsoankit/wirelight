import { landing } from "@wirelight/content/intro";
import { renderToStaticMarkup } from "react-dom/server";
import { LandingPage } from "./LandingPage";

// The landing page as static HTML (0131), for scripts/prerender.mjs at build time: search engines, link
// previews and anyone without scripts read the page's real text. In the browser the app replaces it
// with the live page. Also the page's title, description and structured data (schema.org), all from
// packages/content, so the page and what search engines are told never disagree.

const SITE = "https://wirelight.app/";

export function render() {
  const html = renderToStaticMarkup(<LandingPage main={landing.explore} onStart={() => undefined} />);
  const game = {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: landing.name,
    url: SITE,
    description: landing.seo.description,
    image: `${SITE}og.jpg`,
    screenshot: landing.shots.items.map((s) => `${SITE}${s.src.slice(1)}`),
    genre: ["Educational", "Puzzle"],
    gamePlatform: "Web browser",
    applicationCategory: "GameApplication",
    operatingSystem: "Any (runs in a web browser)",
    inLanguage: "en",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    teaches:
      "How computer networks work: cables, MAC addresses, switches, IP addresses, subnets, DHCP, ARP and routing",
    audience: { "@type": "EducationalAudience", educationalRole: "student" },
    license: "https://opensource.org/licenses/MIT",
    sameAs: [landing.footer.sourceUrl],
  };
  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: landing.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return {
    html,
    title: landing.seo.title,
    description: landing.seo.description,
    // `<` escaped so no text can close the script element early.
    jsonLd: [game, faq].map((d) => JSON.stringify(d).replace(/</g, "\\u003c")),
  };
}
