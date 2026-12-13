export type Recommendation = {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  partner: "manning";
  url: string;
  category: string;
  bestFor: string;
  whyIRecommend: string;
  active: boolean;
  coverImage?: string;
};

export const recommendations: Recommendation[] = [
  {
    id: "building-reliable-ai-systems",
    title: "Building Reliable AI Systems",
    subtitle: "Applications and agents you can trust",
    author: "Rush Shahani",
    partner: "manning",
    url: "https://www.manning.com/books/building-reliable-ai-systems",
    category: "AI Reliability",
    bestFor: "Shipping AI applications and agents you can trust in production",
    whyIRecommend: "", // "[my one-line take]"
    active: true,
  },
  {
    id: "ai-agents-and-applications",
    title: "AI Agents and Applications",
    subtitle: "With LangChain, LangGraph, and MCP",
    author: "Roberto Infante",
    partner: "manning",
    url: "https://www.manning.com/books/ai-agents-and-applications",
    category: "Agentic AI",
    bestFor: "Building agents with LangChain, LangGraph, and MCP",
    whyIRecommend: "", // "[my one-line take]"
    active: true,
  },
  {
    id: "snowflake-data-engineering",
    title: "Snowflake Data Engineering",
    author: "Maja Ferle",
    partner: "manning",
    url: "https://www.manning.com/books/snowflake-data-engineering",
    category: "Data Engineering",
    bestFor: "Data engineers building pipelines and platforms on Snowflake",
    whyIRecommend: "", // "[my one-line take]"
    active: true,
  },
  {
    id: "deep-learning-with-python-3e",
    title: "Deep Learning with Python, Third Edition",
    author: "François Chollet and Matthew Watson",
    partner: "manning",
    url: "https://www.manning.com/books/deep-learning-with-python-third-edition",
    category: "Deep Learning",
    bestFor: "A practical foundation in deep learning with Python",
    whyIRecommend: "", // "[my one-line take]"
    active: true,
  },
  {
    id: "deep-learning-with-pytorch-2e",
    title: "Deep Learning with PyTorch, Second Edition",
    subtitle: "Training and applying deep learning and generative AI models",
    author: "Howard Huang, Eli Stevens, Luca Antiga, Thomas Viehmann",
    partner: "manning",
    url: "https://www.manning.com/books/deep-learning-with-pytorch-second-edition",
    category: "Deep Learning",
    bestFor: "Training and applying deep learning and generative AI models in PyTorch",
    whyIRecommend: "", // "[my one-line take]"
    active: true,
  },
  {
    id: "data-analysis-python-pyspark",
    title: "Data Analysis with Python and PySpark",
    author: "Jonathan Rioux",
    partner: "manning",
    url: "https://www.manning.com/books/data-analysis-with-python-and-pyspark",
    category: "Big Data",
    bestFor: "Scaling data analysis from pandas-style code to PySpark",
    whyIRecommend: "", // "[my one-line take]"
    active: true,
  },
];

export function getRecommendationLink(item: Recommendation): string {
  // TODO: Replace with affiliate-tracked URLs once approved; later route through /go/:id.
  return item.url;
}
