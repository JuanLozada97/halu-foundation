const SITE = "https://fundacion-halu.lovable.app";

interface SeoInput {
  title: string;
  description: string;
  path: string;
}

/** Per-page title, description, canonical and social tags for a route's head(). */
export const seoHead = ({ title, description, path }: SeoInput) => {
  const url = `${SITE}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
};
