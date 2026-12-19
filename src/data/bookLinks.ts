// Single source of truth for Manning affiliate links.
// The spelling of the IDs below is intentional: keep it exactly as registered with Manning.
export const AFFILIATE_AID = "Manning-Affliate";
export const REF_ID = "Manning-Affliate"; // utm_source in direct mode
export const LINK_MODE: "affiliate" | "direct" = "affiliate";
export const MANNING_HOME = "https://www.manning.com/";
export const MANNING_SLUG = "manning";

export type BookLink = {
  slug: string;
  title: string;
  /** Plain Manning product URL, without tracking parameters. */
  manningUrl: string;
};

// Placeholder product URLs: correct any that differ from the live Manning page.
export const books: BookLink[] = [
  {
    slug: "building-reliable-ai-systems",
    title: "Building Reliable AI Systems",
    manningUrl: "https://www.manning.com/books/building-reliable-ai-systems",
  },
  {
    slug: "ai-agents-and-applications",
    title: "AI Agents and Applications",
    manningUrl: "https://www.manning.com/books/ai-agents-and-applications",
  },
  {
    slug: "snowflake-data-engineering",
    title: "Snowflake Data Engineering",
    manningUrl: "https://www.manning.com/books/snowflake-data-engineering",
  },
  {
    slug: "deep-learning-with-python-third-edition",
    title: "Deep Learning with Python, Third Edition",
    manningUrl: "https://www.manning.com/books/deep-learning-with-python-third-edition",
  },
  {
    slug: "deep-learning-with-pytorch-second-edition",
    title: "Deep Learning with PyTorch, Second Edition",
    manningUrl: "https://www.manning.com/books/deep-learning-with-pytorch-second-edition",
  },
  {
    slug: "data-analysis-with-python-and-pyspark",
    title: "Data Analysis with Python and PySpark",
    manningUrl: "https://www.manning.com/books/data-analysis-with-python-and-pyspark",
  },
];

export function buildDestination(
  url: string,
  mode: "affiliate" | "direct" = LINK_MODE,
): string {
  const tracking =
    mode === "affiliate"
      ? `utm_source=Manning-Affliate&utm_medium=affiliate&utm_campaign=affiliate&a_aid=${AFFILIATE_AID}`
      : `utm_source=${REF_ID}&utm_medium=affiliate&utm_campaign=affiliate`;
  return `${url}${url.includes("?") ? "&" : "?"}${tracking}`;
}

/** Destination for a /go/:slug link, or null when the slug is unknown. */
export function resolveDestination(slug: string): string | null {
  if (slug === MANNING_SLUG) return buildDestination(MANNING_HOME);
  const book = books.find((b) => b.slug === slug);
  return book ? buildDestination(book.manningUrl) : null;
}
