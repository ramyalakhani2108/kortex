import { getPostBySlug, getAllPosts } from '@/lib/mdx';
import { generateMetaTags, generateCacheHeaders } from '@/lib/seo';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    return {};
  }

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const meta = generateMetaTags({
    title: post.title,
    description: post.description,
    url: `${baseUrl}/blog/${post.slug}`,
    publishedDate: post.date,
    tags: post.tags,
  });

  return {
    ...meta,
    alternates: {
      canonical: `${baseUrl}/blog/${post.slug}`,
    },
  };
}

export default async function BlogPost({ params }: PageProps) {
  const post = await getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const allPosts = await getAllPosts();
  const postIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const previousPost = postIndex < allPosts.length - 1 ? allPosts[postIndex + 1] : null;
  const nextPost = postIndex > 0 ? allPosts[postIndex - 1] : null;

  return (
    <article className="space-y-8">
      {/* Header */}
      <div className="border-b pb-8">
        <Link href="/blog" className="mb-4 inline-block text-blue-600 hover:underline">
          ← Back to Blog
        </Link>
        <h1 className="text-4xl font-bold mt-4">{post.title}</h1>
        <div className="mt-4 flex flex-col gap-4 text-gray-600">
          <time>
            {new Date(post.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </time>
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mdx-content prose prose-lg max-w-none">
        <MDXRemote source={post.content} />
      </div>

      {/* Navigation */}
      <div className="border-t pt-8">
        <div className="grid gap-4 md:grid-cols-2">
          {previousPost ? (
            <Link href={`/blog/${previousPost.slug}`} className="group">
              <div className="rounded-lg border border-gray-200 p-4 hover:border-gray-400 transition-all">
                <p className="text-sm text-gray-600">← Previous Post</p>
                <h3 className="mt-1 font-semibold group-hover:text-blue-600">{previousPost.title}</h3>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {nextPost ? (
            <Link href={`/blog/${nextPost.slug}`} className="group">
              <div className="rounded-lg border border-gray-200 p-4 hover:border-gray-400 transition-all text-right">
                <p className="text-sm text-gray-600">Next Post →</p>
                <h3 className="mt-1 font-semibold group-hover:text-blue-600">{nextPost.title}</h3>
              </div>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>

      {/* Share */}
      <div className="rounded-lg bg-gray-50 p-6">
        <h3 className="font-semibold">Share this post</h3>
        <div className="mt-4 flex gap-4">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              `${post.title} - ${process.env.NEXT_PUBLIC_API_URL}/blog/${post.slug}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-600"
          >
            Twitter
          </a>
          <a
            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
              `${process.env.NEXT_PUBLIC_API_URL}/blog/${post.slug}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 hover:text-blue-900"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </article>
  );
}
