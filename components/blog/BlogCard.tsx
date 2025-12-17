import Link from 'next/link';
import Image from 'next/image';
import { IconCalendar, IconClock, IconUser } from '@tabler/icons-react';

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image?: string;
  slug: string;
  readingTime?: number;
  featured?: boolean;
}

export default function BlogCard({
  title,
  excerpt,
  date,
  author,
  category,
  image,
  slug,
  readingTime,
  featured = false,
}: BlogCardProps) {
  const formattedDate = new Date(date).toLocaleDateString('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  if (featured) {
    return (
      <Link href={`/blog/${slug}`} className="group block">
        <article className="relative overflow-hidden rounded-2xl bg-neutral-900 aspect-[16/9] lg:aspect-[21/9]">
          {image && (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover opacity-60 group-hover:opacity-40 transition-opacity"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/50 to-transparent" />
          <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
            <span className="inline-block px-3 py-1 bg-primary-500 text-white text-xs font-medium rounded-full mb-4 w-fit">
              {category}
            </span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
              {title}
            </h2>
            <p className="text-neutral-300 mb-4 max-w-2xl line-clamp-2">{excerpt}</p>
            <div className="flex items-center gap-4 text-sm text-neutral-400">
              <span className="flex items-center gap-1">
                <IconUser className="w-4 h-4" />
                {author}
              </span>
              <span className="flex items-center gap-1">
                <IconCalendar className="w-4 h-4" />
                {formattedDate}
              </span>
              {readingTime && (
                <span className="flex items-center gap-1">
                  <IconClock className="w-4 h-4" />
                  {readingTime} menit baca
                </span>
              )}
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/blog/${slug}`} className="group block">
      <article className="bg-white dark:bg-neutral-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
        <div className="relative aspect-[16/9] bg-neutral-200 dark:bg-neutral-700">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-400">
              <span className="text-4xl">📝</span>
            </div>
          )}
          <span className="absolute top-3 left-3 px-3 py-1 bg-primary-500 text-white text-xs font-medium rounded-full">
            {category}
          </span>
        </div>
        <div className="p-5">
          <h3 className="font-semibold text-lg text-neutral-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4 line-clamp-2">
            {excerpt}
          </p>
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
            <span className="flex items-center gap-1">
              <IconUser className="w-3.5 h-3.5" />
              {author}
            </span>
            <span className="flex items-center gap-1">
              <IconCalendar className="w-3.5 h-3.5" />
              {formattedDate}
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
