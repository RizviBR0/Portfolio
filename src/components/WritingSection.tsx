import { ArrowRight } from "lucide-react";
import { posts } from "../data/blog";
import { PostCard } from "./PostCard";
import { Reveal } from "./Reveal";

export function WritingSection() {
  return (
    <section className="writing" aria-labelledby="writing-title">
      <div className="writing-heading">
        <Reveal><h2 id="writing-title">From the <em>blog</em></h2></Reveal>
        <a href="/blog" className="text-link">All posts <ArrowRight size={18} aria-hidden /></a>
      </div>
      <div className="post-grid">
        {posts.slice(0, 3).map(post => <PostCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
