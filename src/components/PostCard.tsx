import { ArrowUpRight } from "lucide-react";
import { coverPath, postPath, type Post } from "../data/blog.ts";

export function PostCard({ post, minutes, featured = false }: { post: Post; minutes?: number; featured?: boolean }) {
  return (
    <a className="post-card" href={postPath(post)} data-topic={post.topic} hidden={featured}
      data-featured={featured || undefined} data-description={minutes ? post.description : undefined}>
      <div className="post-cover">
        <img src={coverPath(post)} alt="" loading="lazy" width="1200" height="630" />
      </div>
      <span className="post-meta">{post.topic}{minutes && <span>{minutes} min read</span>}</span>
      <div className="post-title">{post.title}<ArrowUpRight size={21} aria-hidden /></div>
    </a>
  );
}
