'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Code block component with syntax highlighting styling
function CodeBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  const language = className?.replace('language-', '') || 'text';
  
  return (
    <div className="relative my-4 rounded-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-neutral-800 text-neutral-400 text-xs">
        <span className="uppercase">{language}</span>
      </div>
      <pre className="p-4 bg-neutral-900 text-neutral-100 overflow-x-auto text-sm">
        <code className={className}>{children}</code>
      </pre>
    </div>
  );
}

// Medical terminology tooltip
interface TooltipProps {
  term: string;
  definition: string;
  children: React.ReactNode;
}

function MedicalTooltip({ term, definition, children }: TooltipProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        className="border-b border-dashed border-primary-500 cursor-help"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
      >
        {children}
      </span>
      {isOpen && (
        <span className="absolute z-10 left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-2 bg-neutral-900 text-white text-sm rounded-lg shadow-lg w-64">
          <strong className="text-primary-400">{term}</strong>
          <br />
          {definition}
        </span>
      )}
    </span>
  );
}

// Callout/blockquote component
function Callout({ children, type = 'info' }: { children: React.ReactNode; type?: 'info' | 'warning' | 'success' }) {
  const styles = {
    info: 'bg-blue-50 border-blue-500 text-blue-800 dark:bg-blue-900/20 dark:text-blue-200',
    warning: 'bg-yellow-50 border-yellow-500 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200',
    success: 'bg-green-50 border-green-500 text-green-800 dark:bg-green-900/20 dark:text-green-200',
  };

  return (
    <div className={`my-6 p-4 border-l-4 rounded-r-xl ${styles[type]}`}>
      {children}
    </div>
  );
}

// Custom MDX components
export const mdxComponents = {
  // Headings
  h1: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1 className="text-3xl md:text-4xl font-bold text-neutral-900 dark:text-white mt-8 mb-4" {...props}>
      {children}
    </h1>
  ),
  h2: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 dark:text-white mt-8 mb-4 scroll-mt-20" {...props}>
      {children}
    </h2>
  ),
  h3: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 dark:text-white mt-6 mb-3 scroll-mt-20" {...props}>
      {children}
    </h3>
  ),
  h4: ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4 className="text-lg font-semibold text-neutral-900 dark:text-white mt-4 mb-2" {...props}>
      {children}
    </h4>
  ),

  // Paragraphs
  p: ({ children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed my-4" {...props}>
      {children}
    </p>
  ),

  // Lists
  ul: ({ children, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="my-4 ml-6 space-y-2 list-disc text-neutral-700 dark:text-neutral-300" {...props}>
      {children}
    </ul>
  ),
  ol: ({ children, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="my-4 ml-6 space-y-2 list-decimal text-neutral-700 dark:text-neutral-300" {...props}>
      {children}
    </ol>
  ),
  li: ({ children, ...props }: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  ),

  // Links
  a: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
    const isExternal = href?.startsWith('http');
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 dark:text-primary-400 hover:underline"
          {...props}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href || '#'} className="text-primary-600 dark:text-primary-400 hover:underline" {...props}>
        {children}
      </Link>
    );
  },

  // Blockquote
  blockquote: ({ children, ...props }: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote
      className="my-6 pl-4 border-l-4 border-primary-500 italic text-neutral-600 dark:text-neutral-400"
      {...props}
    >
      {children}
    </blockquote>
  ),

  // Code
  code: ({ children, className, ...props }: React.HTMLAttributes<HTMLElement>) => {
    if (className?.startsWith('language-')) {
      return <CodeBlock className={className}>{children}</CodeBlock>;
    }
    return (
      <code
        className="px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-primary-600 dark:text-primary-400 rounded text-sm"
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ children }: { children: React.ReactNode }) => <>{children}</>,

  // Table
  table: ({ children, ...props }: React.HTMLAttributes<HTMLTableElement>) => (
    <div className="my-6 overflow-x-auto">
      <table className="w-full border-collapse" {...props}>
        {children}
      </table>
    </div>
  ),
  thead: ({ children, ...props }: React.HTMLAttributes<HTMLTableSectionElement>) => (
    <thead className="bg-neutral-100 dark:bg-neutral-800" {...props}>
      {children}
    </thead>
  ),
  th: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th className="px-4 py-2 text-left font-semibold text-neutral-900 dark:text-white border-b border-neutral-200 dark:border-neutral-700" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td className="px-4 py-2 text-neutral-700 dark:text-neutral-300 border-b border-neutral-200 dark:border-neutral-700" {...props}>
      {children}
    </td>
  ),

  // Horizontal rule
  hr: (props: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-8 border-neutral-200 dark:border-neutral-700" {...props} />
  ),

  // Images
  img: ({ src, alt }: React.ImgHTMLAttributes<HTMLImageElement>) => {
    const imageSrc = typeof src === 'string' ? src : '/placeholder.jpg';
    return (
      <span className="block my-6">
        <Image
          src={imageSrc}
          alt={alt || ''}
          width={800}
          height={450}
          className="rounded-xl w-full"
        />
        {alt && (
          <span className="block text-center text-sm text-neutral-500 mt-2">{alt}</span>
        )}
      </span>
    );
  },

  // Strong and em
  strong: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-neutral-900 dark:text-white" {...props}>
      {children}
    </strong>
  ),
  em: ({ children, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <em className="italic" {...props}>
      {children}
    </em>
  ),

  // Custom components
  Callout,
  MedicalTooltip,
};

export default mdxComponents;
