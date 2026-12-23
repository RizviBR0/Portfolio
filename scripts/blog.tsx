import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { ArrowLeft, ArrowRight, Search } from "lucide-react";
import { Marked } from "marked";
import { PostCard } from "../src/components/PostCard.tsx";
import { posts, postPath, coverPath, type Post } from "../src/data/blog.ts";
import { printCovers } from "./covers.ts";

const base = "https://rizvi.pro.bd";
const author = { "@type": "Person", "@id": base + "/#person", name: "Sabbir Rizvi", url: base + "/" };
const blogTitle = "Product engineering, design and AI blog";
const description = "Sabbir Rizvi’s field notes from Dhaka on building web and mobile apps, designing products, working with AI and hiring developers in Bangladesh.";

function readPost(post: Post) {
  const markdown = readFileSync("content/blog/" + post.slug + ".md", "utf8");
  const sections: { id: string; title: string }[] = [];
  const parser = new Marked({
    renderer: {
      heading({ depth, text }) {
        if (depth !== 2) return false;
        const id = text.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
        if (sections.some(section => section.id === id)) throw Error("Duplicate section in " + post.slug);
        sections.push({ id, title: text });
        return renderToStaticMarkup(<h2 id={id}>{text}</h2>);
      },
    },
  });
  // Only author-controlled, local Markdown is rendered.
  const html = parser.parse(markdown, { async: false });
  const words = html.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  return { ...post, html, words, sections, minutes: Math.ceil(words / 220) };
}

type Article = ReturnType<typeof readPost>;

function BlogIndex({ articles }: { articles: Article[] }) {
  const featured = articles[0];
  return (
    <>
      <header className="journal-title">
        <h1>Field <em>notes</em></h1>
        <p>What I’m learning about design, engineering and AI while building products in Dhaka.</p>
      </header>
      <a href={postPath(featured)} className="feature">
        <div className="post-cover"><img src={coverPath(featured)} width="1200" height="630" alt="" fetchPriority="high" /></div>
        <div>
          <span className="post-meta">Featured<span>{featured.minutes} min read</span></span>
          <h2>{featured.title}</h2>
          <p>{featured.description}</p>
          <span className="text-link">Read article <ArrowRight size={19} aria-hidden /></span>
        </div>
      </a>
      <section aria-label="Browse articles" className="library">
        <div className="post-tools" hidden>
          <div role="group" aria-label="Filter by topic">
            {["All posts", ...new Set(articles.map(post => post.topic))].map((topic, i) =>
              <button key={topic} aria-pressed={i === 0} data-filter={i ? topic : ""}>{topic}</button>
            )}
          </div>
          <label><Search size={17} aria-hidden /><input type="search" aria-label="Search posts" placeholder="Search posts" /></label>
        </div>
        <div className="post-grid">
          {articles.map(post => <PostCard key={post.slug} post={post} minutes={post.minutes} featured={post === featured} />)}
        </div>
        <p role="status" className="post-status" />
        <button className="text-link reset-search" hidden>Clear filters</button>
      </section>
    </>
  );
}

function ArticlePage({ article, articles }: { article: Article; articles: Article[] }) {
  const links = article.sections.map(({ id, title }) => <a key={id} href={"#" + id}>{title}</a>);
  return (
    <>
      <article className="article">
        <a href="/blog" className="text-link"><ArrowLeft size={17} aria-hidden />All posts</a>
        <header className="story-head">
          <div>
            <div className="post-meta">{article.topic}<span>{article.minutes} min read</span></div>
            <h1>{article.title}</h1>
            <div className="byline">
              <a href="/#about" rel="author">Sabbir Rizvi</a>
              <time dateTime={article.published}>{new Date(article.published).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</time>
            </div>
          </div>
          <img src={coverPath(article)} alt="" width="1200" height="630" fetchPriority="high" />
        </header>
        <div className="reading">
          <nav aria-label="On this page" className="contents">
            <div><b>On this page</b>{links}</div>
            <details><summary>On this page</summary>{links}</details>
          </nav>
          <div className="prose" dangerouslySetInnerHTML={{ __html: article.html }} />
        </div>
      </article>
      <section className="continued" aria-labelledby="continue-title">
        <h2 id="continue-title">Keep <em>reading</em></h2>
        <div className="post-grid">
          {article.related.map(slug => {
            const related = articles.find(item => item.slug === slug);
            if (!related || related === article) throw Error("Invalid related article " + slug);
            return <PostCard key={slug} post={related} minutes={related.minutes} />;
          })}
        </div>
      </section>
    </>
  );
}

function page(articles: Article[], article?: Article) {
  const url = base + (article ? postPath(article) : "/blog");
  const title = article?.title ?? blogTitle;
  const summary = article?.description ?? description;
  const image = base + coverPath(article ?? articles[0]);
  const common = { url, name: title, description: summary, author, inLanguage: "en", image };
  const schema = article ? {
    "@type": "BlogPosting", ...common, headline: title, mainEntityOfPage: url, publisher: author,
    datePublished: article.published, dateModified: article.updated ?? article.published, articleSection: article.topic,
    wordCount: article.words, isPartOf: { "@type": "Blog", url: base + "/blog", name: blogTitle },
  } : {
    "@type": "Blog", ...common,
    blogPost: articles.map(post => ({ "@type": "BlogPosting", headline: post.title, url: base + postPath(post), datePublished: post.published, author, image: base + coverPath(post) })),
  };
  const crumbs = [{ name: "Sabbir Rizvi", item: base + "/" }, { name: "Blog", item: base + "/blog" }];
  if (article) crumbs.push({ name: title, item: url });
  const graph = { "@context": "https://schema.org", "@graph": [schema, {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((item, i) => ({ "@type": "ListItem", position: i + 1, ...item })),
  }] };
  return "<!doctype html>\n" + renderToStaticMarkup(
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{title + " | Sabbir Rizvi"}</title>
        <meta name="description" content={summary} />
        <meta name="author" content={author.name} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#f4efee" />
        <script src="/theme.js" />
        <link rel="canonical" href={url} />
        <link rel="icon" href="/mark.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/favicon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta property="og:type" content={article ? "article" : "website"} />
        <meta property="og:site_name" content="Sabbir Rizvi Portfolio" />
        <meta property="og:url" content={url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={summary} />
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        {article && <meta property="article:published_time" content={article.published} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={summary} />
        <meta name="twitter:image" content={image} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replaceAll("<", "\\u003c") }} />
        <link rel="stylesheet" href="/src/index.css" />
      </head>
      <body>
        <div className="page" id="top">
          <a className="skip-link" href="#main-content">Skip to main content</a>
          <div id="blog-nav">
            <header className="masthead">
              <a className="wordmark" href="/" aria-label="Sabbir Rizvi, home">
                <img className="brand-mark" src="/mark.svg" width="35" height="35" alt="" />Sabbir Rizvi
              </a>
              <nav aria-label="Main">
                <a href="/#projects">Work</a>
                <a href="/#about">About</a>
                <a href="/blog" aria-current="location">Blog</a>
              </nav>
            </header>
          </div>
          <main id="main-content" tabIndex={-1}>
            {article ? <ArticlePage articles={articles} article={article} /> : <BlogIndex articles={articles} />}
          </main>
          <div id="blog-footer"><a href="/#contact" className="text-link">Contact Sabbir Rizvi</a></div>
        </div>
        <script type="module" src="/src/blog.tsx" />
      </body>
    </html>
  );
}

function writeChanged(path: string, text: string) {
  if (!existsSync(path) || readFileSync(path, "utf8") !== text) writeFileSync(path, text);
}

export function generateBlog(routes: Map<string, string>) {
  const articles = posts.map(readPost);
  const pages = new Map([["/", "2026-12-24"], ["/services", "2026-12-24"]]);
  const projectDates: Record<string, string> = {
    "/projects/arohon": "2026-12-20",
    "/projects/loome": "2026-12-20",
    "/projects/woff-space": "2026-12-20",
    "/projects/ideavault": "2026-12-20",
    "/projects/flexpoint": "2026-12-23",
    "/projects/linquo": "2026-12-23",
    "/projects/sellium": "2026-12-23",
  };
  for (const route of routes.keys()) {
    if (!route.startsWith("/projects/")) continue;
    if (!projectDates[route]) throw Error("Missing sitemap date for " + route);
    pages.set(route, projectDates[route]);
  }
  pages.set("/blog", articles.map(item => item.updated ?? item.published).sort().at(-1)!);
  mkdirSync("blog", { recursive: true });
  printCovers();
  writeChanged("blog/index.html", page(articles));
  for (const article of articles) {
    const path = postPath(article);
    if (pages.has(path)) throw Error("Duplicate blog URL " + path);
    pages.set(path, article.updated ?? article.published);
    writeChanged(path.slice(1) + ".html", page(articles, article));
  }
  writeChanged("public/sitemap.xml", [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Array.from(pages, ([path, date]) => "  <url><loc>" + base + path + "</loc><lastmod>" + date + "</lastmod></url>"),
    "</urlset>", "",
  ].join("\n"));
}
