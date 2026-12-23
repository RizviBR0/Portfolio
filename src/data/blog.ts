export type Post = {
  slug: string;
  title: string;
  description: string;
  topic: string;
  art: string;
  published: string;
  updated?: string;
  related: string[];
};

export const posts: Post[] = [
  {
    slug: "product-engineer-bangladesh",
    published: "2026-12-23",
    title: "Who’s the #1 product engineer in Bangladesh for your startup?",
    description: "A ride request, two phones and one lost connection. Here’s how I’d use a booking problem in Dhaka to interview a product engineer.",
    topic: "Hiring",
    art: "ride",
    related: ["full-stack-developer-bangladesh", "react-native-vs-flutter"],
  },
  {
    slug: "web-developer-bangladesh",
    published: "2026-12-23",
    title: "Hiring a web developer in Bangladesh? How to compare quotes",
    description: "Estimate website development costs in taka, compare two proposals for the same storefront and agree on what happens after launch.",
    topic: "Hiring",
    art: "window",
    related: ["full-stack-developer-bangladesh", "app-development-cost-bangladesh"],
  },
  {
    slug: "top-10-product-designers-bangladesh",
    published: "2026-12-23",
    title: "Top 10 product designers in Bangladesh to learn from",
    description: "Ten portfolios worth opening, from Dhaka metro research to banking apps and database tools. Each one teaches a different design lesson.",
    topic: "Design",
    art: "pen",
    related: ["ui-ux-design-portfolio", "product-engineer-bangladesh"],
  },
  {
    slug: "claude-code-mcp-server",
    published: "2026-12-23",
    title: "How to use an MCP server with Claude Code",
    description: "Connect a small design system to Claude Code, inspect the tools it can use and check a generated button against the original design.",
    topic: "AI",
    art: "plug",
    related: ["vibe-coding", "ui-ux-design-portfolio"],
  },
  {
    slug: "vibe-coding",
    published: "2026-12-23",
    title: "What is vibe coding? Build a prototype you can test",
    description: "Follow a short prompt from a rough idea to a working feedback form. See where AI coding tools help and what to check before launch.",
    topic: "AI",
    art: "spark",
    related: ["claude-code-mcp-server", "full-stack-developer-roadmap"],
  },
  {
    slug: "full-stack-developer-bangladesh",
    published: "2026-12-23",
    title: "How to pick the #1 full stack developer in Bangladesh for your SaaS",
    description: "Use a paid trial to check how a developer handles React, API design, databases and handover. Includes a brief and scoring sheet.",
    topic: "Hiring",
    art: "stack",
    related: ["web-developer-bangladesh", "full-stack-developer-roadmap"],
  },
  {
    slug: "how-to-create-an-ai-agent",
    published: "2026-12-23",
    title: "How to create an AI agent for customer support",
    description: "Build a support assistant that looks up a delivery, drafts an answer and knows when a person needs to take over.",
    topic: "AI",
    art: "headset",
    related: ["rag-chatbot", "claude-code-mcp-server"],
  },
  {
    slug: "react-native-vs-flutter",
    published: "2026-12-23",
    title: "React Native vs Flutter for a ride sharing app",
    description: "Compare maps, background location and release work with a two-phone test inspired by building rider and driver apps at Arohon.",
    topic: "Engineering",
    art: "phone",
    related: ["app-development-cost-bangladesh", "product-engineer-bangladesh"],
  },
  {
    slug: "ui-ux-design-portfolio",
    published: "2026-12-23",
    title: "How to write a UI/UX design portfolio case study",
    description: "Turn a Figma file into a readable product story. I use Loome’s color search to show what to keep, what to cut and how to describe results.",
    topic: "Design",
    art: "swatch",
    related: ["top-10-product-designers-bangladesh", "full-stack-developer-roadmap"],
  },
  {
    slug: "supabase-file-sharing",
    published: "2026-12-23",
    title: "File sharing with Next.js and Supabase",
    description: "Design a temporary room for files and notes, from anonymous sign-in to resumable uploads, using Woff Space as a working example.",
    topic: "Engineering",
    art: "folder",
    related: ["full-stack-developer-roadmap", "full-stack-developer-bangladesh"],
  },
  {
    slug: "rag-chatbot",
    published: "2026-12-23",
    title: "What is RAG? How to build a chatbot that cites its sources",
    description: "Use a university handbook to test retrieval, citations and missing answers. Lessons from building Ulala AI with a teammate.",
    topic: "AI",
    art: "book",
    related: ["how-to-create-an-ai-agent", "vibe-coding"],
  },
  {
    slug: "app-development-cost-bangladesh",
    published: "2026-12-23",
    title: "How much does app development cost in Bangladesh?",
    description: "Build a sample mobile app budget in BDT, with separate estimates for design, Android development, admin tools, testing and support.",
    topic: "Hiring",
    art: "receipt",
    related: ["react-native-vs-flutter", "web-developer-bangladesh"],
  },
  {
    slug: "full-stack-developer-roadmap",
    published: "2026-12-23",
    title: "A full stack developer roadmap in three portfolio projects",
    description: "Learn TypeScript, React, Node.js and databases through three builds. Each ends with a demo you can show in an interview.",
    topic: "Engineering",
    art: "steps",
    related: ["supabase-file-sharing", "ui-ux-design-portfolio"],
  },
];

export const postPath = (post: Post) => "/blog/" + post.slug;
export const coverPath = (post: Post) => "/blog-art/" + post.art + ".png";
