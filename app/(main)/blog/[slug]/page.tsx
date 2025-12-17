import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { IconChevronRight, IconCalendar, IconClock, IconArrowLeft } from '@tabler/icons-react';
import { blogPosts } from '@/lib/data/blog';
import ReadingProgressBar from '@/components/blog/ReadingProgressBar';
import TableOfContents from '@/components/blog/TableOfContents';
import AuthorBio from '@/components/blog/AuthorBio';
import RelatedPosts from '@/components/blog/RelatedPosts';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

// Generate static paths
export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.id,
  }));
}

// Dynamic metadata
export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    return { title: 'Post Not Found' };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.id === slug);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const readingTime = Math.ceil(post.content.split(' ').length / 200);

  // Transform posts for related posts
  const allPosts = blogPosts.map((p) => ({
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    author: p.author,
    category: p.category as 'Health Tips' | 'Medical News' | 'Patient Stories',
    image: p.image,
    slug: p.id,
    readingTime: Math.ceil(p.content.split(' ').length / 200),
  }));

  // Filter related posts by same category
  const relatedPosts = allPosts.filter((p) => p.category === post.category);

  return (
    <>
      <ReadingProgressBar />

      {/* Hero/Header */}
      <section className="relative py-16 pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 dark:from-primary-800 dark:via-primary-900 dark:to-neutral-900" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <IconChevronRight className="w-4 h-4" />
            <Link href="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <IconChevronRight className="w-4 h-4" />
            <span className="text-white">{post.category}</span>
          </nav>

          {/* Category */}
          <span className="inline-block px-3 py-1 bg-white/20 text-white text-sm font-medium rounded-full mb-4">
            {post.category}
          </span>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-white/80">
            <span className="flex items-center gap-2">
              <IconCalendar className="w-4 h-4" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-2">
              <IconClock className="w-4 h-4" />
              {readingTime} menit baca
            </span>
            <span>Oleh {post.author}</span>
          </div>
        </div>
      </section>

      {/* Featured Image */}
      {post.image && (
        <div className="relative -mt-8 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      )}

      {/* Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-12">
            {/* Table of Contents (desktop) */}
            <aside className="hidden xl:block w-64 flex-shrink-0">
              <TableOfContents />
            </aside>

            {/* Article */}
            <article className="flex-1 max-w-3xl">
              {/* Excerpt */}
              <p className="text-xl text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
                {post.excerpt}
              </p>

              {/* Content (rendered from plain text for now) */}
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {post.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-neutral-700 dark:text-neutral-300 leading-relaxed my-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Author Bio */}
              <AuthorBio name={post.author} />

              {/* Related Posts */}
              <RelatedPosts posts={relatedPosts} currentSlug={slug} />

              {/* Back to Blog */}
              <div className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-700">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium hover:underline"
                >
                  <IconArrowLeft className="w-4 h-4" />
                  Kembali ke Blog
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
