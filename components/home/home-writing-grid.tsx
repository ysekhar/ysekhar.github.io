import Link from "next/link";

import { BlogCategoryBadge } from "@/components/blog/blog-category-badge";
import { BlogCoverImageView } from "@/components/blog/blog-cover-image";
import { formatBlogArchiveDate } from "@/lib/blog-archive";
import {
  getBlogContentTypeLabel,
  getBlogPosts,
  type BlogPost,
} from "@/lib/blog-posts";
import { getWritingPath } from "@/lib/site";
import { cn } from "@/lib/utils";

const FEATURED_WRITING_COUNT = 6;

export function getFeaturedWritingsForHome(limit = FEATURED_WRITING_COUNT): BlogPost[] {
  return getBlogPosts().slice(0, limit);
}

function HomeWritingCard({ post }: { post: BlogPost }) {
  const dateLabel = formatBlogArchiveDate(post.publishedAt);

  return (
    <Link
      href={getWritingPath(post.slug)}
      className="home-writing-card group"
    >
      <BlogCoverImageView
        cover={post.coverImage}
        variant="card"
        className="home-writing-card-cover"
      />
      <div className="home-writing-card-body">
        <h3 className="home-writing-card-title">{post.title}</h3>
      </div>
      <div className="home-writing-card-meta">
        <BlogCategoryBadge label={getBlogContentTypeLabel(post.contentType)} />
        {dateLabel ? (
          <span className="home-writing-card-date">{dateLabel}</span>
        ) : null}
      </div>
    </Link>
  );
}

export function HomeWritingGrid({
  posts = getFeaturedWritingsForHome(),
  className,
}: {
  posts?: BlogPost[];
  className?: string;
}) {
  return (
    <div className={cn("home-writing-showcase", className)}>
      {posts.map((post) => (
        <HomeWritingCard key={post.slug} post={post} />
      ))}
    </div>
  );
}
