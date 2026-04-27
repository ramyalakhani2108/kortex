import { getAllPosts } from '@/lib/mdx';
import Link from 'next/link';

export default async function BlogListing() {
  const posts = await getAllPosts();

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="mt-4 text-gray-600">No posts yet. Check back soon!</p>
      </div>
    );
  }

  const allTags = Array.from(new Set(posts.flatMap((p) => p.tags)));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Blog</h1>
        <p className="mt-2 text-gray-600">
          {posts.length} {posts.length === 1 ? 'post' : 'posts'}
        </p>
      </div>

      {/* Tags */}
      {allTags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          <Link
            href="/blog"
            className="inline-block rounded-full bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
          >
            All ({posts.length})
          </Link>
          {allTags.map((tag) => {
            const count = posts.filter((p) => p.tags.includes(tag)).length;
            return (
              <span
                key={tag}
                className="inline-block rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-default"
              >
                {tag} ({count})
              </span>
            );
          })}
        </div>
      )}

      {/* Posts Grid */}
      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group block overflow-hidden rounded-lg border border-gray-200 p-6 hover:border-gray-400 hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h2>
                <p className="mt-2 text-gray-600">{post.description}</p>
                <time className="mt-4 block text-sm text-gray-500">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
              </div>
            </div>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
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
          </Link>
        ))}
      </div>
    </div>
  );
}
