import { defineDocumentType, makeSource } from 'contentlayer2/source-files';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import remarkGfm from 'remark-gfm';

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `blog/**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string',
      required: true,
      description: 'The title of the post',
    },
    date: {
      type: 'date',
      required: true,
      description: 'The publication date',
    },
    excerpt: {
      type: 'string',
      required: true,
      description: 'A short excerpt for previews',
    },
    category: {
      type: 'enum',
      options: ['Health Tips', 'Medical News', 'Patient Stories'],
      required: true,
      description: 'The category of the post',
    },
    author: {
      type: 'string',
      required: true,
      description: 'The author name',
    },
    authorImage: {
      type: 'string',
      required: false,
      description: 'URL to author image',
    },
    authorBio: {
      type: 'string',
      required: false,
      description: 'Short bio of the author',
    },
    image: {
      type: 'string',
      required: false,
      description: 'Featured image for the post',
    },
    featured: {
      type: 'boolean',
      default: false,
      description: 'Whether this is a featured post',
    },
    tags: {
      type: 'list',
      of: { type: 'string' },
      default: [],
      description: 'Tags for the post',
    },
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (post) => post._raw.flattenedPath.replace('blog/', ''),
    },
    url: {
      type: 'string',
      resolve: (post) => `/blog/${post._raw.flattenedPath.replace('blog/', '')}`,
    },
    readingTime: {
      type: 'number',
      resolve: (post) => {
        const wordsPerMinute = 200;
        const wordCount = post.body.raw.split(/\s+/).length;
        return Math.ceil(wordCount / wordsPerMinute);
      },
    },
  },
}));

export default makeSource({
  contentDirPath: 'content',
  documentTypes: [Post],
  mdx: {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypeAutolinkHeadings,
        {
          behavior: 'wrap',
          properties: {
            className: ['anchor'],
          },
        },
      ],
    ],
  },
});
