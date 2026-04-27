import { getAllPosts } from '@/lib/mdx';
import Link from 'next/link';

export default async function Home() {
  const posts = await getAllPosts();
  const recentPosts = posts.slice(0, 3);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          Welcome to {process.env.NEXT_PUBLIC_BLOG_TITLE || 'Kortex'}
        </h1>
        <p className="mt-4 text-xl text-gray-600">
          {process.env.NEXT_PUBLIC_BLOG_DESCRIPTION || 'A modern blogging platform'}
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/blog"
            className="rounded-lg bg-black px-6 py-3 text-white hover:bg-gray-800"
          >
            Read Blog
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-black px-6 py-3 hover:bg-gray-100"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Recent Posts */}
      <section>
        <h2 className="text-3xl font-bold">Latest Posts</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {recentPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block overflow-hidden rounded-lg border border-gray-200 p-6 hover:border-gray-400 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-semibold group-hover:text-blue-600">{post.title}</h3>
              <p className="mt-2 text-gray-600">{post.description}</p>
              <div className="mt-4 flex items-center justify-between">
                <time className="text-sm text-gray-500">
                  {new Date(post.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </time>
                {post.tags.length > 0 && (
                  <div className="flex gap-2">
                    {post.tags.slice(0, 2).map((tag) => (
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
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">⚡ Lightning Fast</h3>
          <p className="mt-2 text-gray-600">Built on Vinext and Next.js 14 for optimal performance</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">📝 MDX Support</h3>
          <p className="mt-2 text-gray-600">Write with Markdown and embed React components</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">🔍 SEO Optimized</h3>
          <p className="mt-2 text-gray-600">Automatic sitemap, RSS feed, and meta tags</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">🌐 Edge Ready</h3>
          <p className="mt-2 text-gray-600">Deploy to Cloudflare for global distribution</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">💾 Database Ready</h3>
          <p className="mt-2 text-gray-600">Optional MySQL integration on MAMP</p>
        </div>
        <div className="rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold">🎨 Tailwind CSS</h3>
          <p className="mt-2 text-gray-600">Beautiful, responsive design out of the box</p>
        </div>
      </section>
    </div>
  );
}
