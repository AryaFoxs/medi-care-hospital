import Link from 'next/link';
import BlogCard from './BlogCard';

interface RelatedPost {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image?: string;
  slug: string;
  readingTime?: number;
}

interface RelatedPostsProps {
  posts: RelatedPost[];
  currentSlug: string;
}

export default function RelatedPosts({ posts, currentSlug }: RelatedPostsProps) {
  // Filter out current post and limit to 3
  const relatedPosts = posts
    .filter((post) => post.slug !== currentSlug)
    .slice(0, 3);

  if (relatedPosts.length === 0) return null;

  return (
    <section className="mt-12 pt-12 border-t border-neutral-200 dark:border-neutral-700">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-white">
          Artikel Terkait
        </h2>
        <Link
          href="/blog"
          className="text-primary-600 dark:text-primary-400 text-sm font-medium hover:underline"
        >
          Lihat Semua →
        </Link>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {relatedPosts.map((post) => (
          <BlogCard key={post.slug} {...post} />
        ))}
      </div>
    </section>
  );
}
