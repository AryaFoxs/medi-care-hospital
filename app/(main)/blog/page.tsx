import { Metadata } from 'next';
import { IconArticle } from '@tabler/icons-react';
import BlogContent from '@/components/blog/BlogContent';

// Import blog posts from lib/data (fallback if ContentLayer not built yet)
import { blogPosts } from '@/lib/data/blog';

export const metadata: Metadata = {
  title: 'Blog Kesehatan',
  description:
    'Baca artikel terbaru tentang kesehatan, tips hidup sehat, dan berita medis dari tim dokter MediCare Hospital.',
};

// Transform blog posts to match expected format
function transformPosts() {
  return blogPosts.map((post) => ({
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    author: post.author,
    category: post.category as 'Health Tips' | 'Medical News' | 'Patient Stories',
    image: post.image,
    slug: post.id,
    readingTime: Math.ceil(post.content.split(' ').length / 200),
    featured: false,
  }));
}

export default function BlogPage() {
  const posts = transformPosts();

  // Set first two posts as featured
  if (posts.length > 0) posts[0].featured = true;

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900" />
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`,
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
            <IconArticle className="w-4 h-4" />
            <span className="text-sm font-medium">Blog Kesehatan</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Artikel &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-300 to-accent-400">
              Berita Kesehatan
            </span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Temukan informasi kesehatan terpercaya, tips hidup sehat, dan cerita inspiratif dari
            tim medis dan pasien kami.
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-12 bg-neutral-50 dark:bg-neutral-900 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogContent posts={posts} />
        </div>
      </section>
    </>
  );
}
