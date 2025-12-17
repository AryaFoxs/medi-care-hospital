'use client';

import { useState } from 'react';
import { IconPlus, IconEdit, IconTrash, IconEye, IconSearch } from '@tabler/icons-react';
import Link from 'next/link';
import { blogPosts } from '@/lib/data/blog';

const statusStyles: Record<string, string> = {
  published: 'bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-400',
  draft: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400',
};

export default function BlogManagementPage() {
  const [search, setSearch] = useState('');
  const [showEditor, setShowEditor] = useState(false);

  const filteredPosts = blogPosts.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900 dark:text-white">Blog</h1>
          <p className="text-neutral-600 dark:text-neutral-400">Manage health articles and news</p>
        </div>
        <button 
          onClick={() => setShowEditor(true)}
          className="btn btn-primary"
        >
          <IconPlus className="w-5 h-5" />
          New Article
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <IconSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white"
        />
      </div>

      {/* Articles Table */}
      <div className="bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-neutral-50 dark:bg-neutral-700/50">
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Title</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase hidden md:table-cell">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase hidden lg:table-cell">Author</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Date</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Status</th>
                <th className="px-4 py-3 text-right text-xs font-medium text-neutral-500 dark:text-neutral-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700">
              {filteredPosts.map((post) => (
                <tr key={post.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-700/50">
                  <td className="px-4 py-3">
                    <div className="max-w-xs">
                      <p className="font-medium text-neutral-900 dark:text-white truncate">{post.title}</p>
                      <p className="text-xs text-neutral-500 truncate">{post.excerpt}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400 hidden md:table-cell">
                    <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-700 rounded-full text-xs">
                      {post.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400 hidden lg:table-cell">
                    {post.author}
                  </td>
                  <td className="px-4 py-3 text-sm text-neutral-600 dark:text-neutral-400">
                    {new Date(post.date).toLocaleDateString('id-ID')}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${statusStyles.published}`}>
                      published
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/blog/${post.id}`}
                        className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700"
                        target="_blank"
                      >
                        <IconEye className="w-4 h-4 text-neutral-500" />
                      </Link>
                      <button className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-700">
                        <IconEdit className="w-4 h-4 text-neutral-500" />
                      </button>
                      <button className="p-1.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/20">
                        <IconTrash className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Article Editor Modal */}
      {showEditor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-neutral-800 rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white mb-4">
              New Article
            </h2>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Title
                </label>
                <input type="text" className="input" placeholder="Article title" />
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                    Category
                  </label>
                  <select className="input">
                    <option>Health Tips</option>
                    <option>Medical News</option>
                    <option>Patient Stories</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                    Author
                  </label>
                  <input type="text" className="input" placeholder="Author name" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Excerpt
                </label>
                <textarea 
                  className="input h-20 resize-none" 
                  placeholder="Brief description..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">
                  Content (Markdown)
                </label>
                <textarea 
                  className="input h-48 resize-none font-mono text-sm" 
                  placeholder="Write your article in Markdown..."
                />
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditor(false)}
                  className="flex-1 btn btn-outline"
                >
                  Cancel
                </button>
                <button type="button" className="flex-1 btn bg-neutral-200 text-neutral-700 hover:bg-neutral-300">
                  Save Draft
                </button>
                <button type="submit" className="flex-1 btn btn-primary">
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
