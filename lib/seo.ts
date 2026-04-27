export interface SEOMetadata {
  title: string;
  description: string;
  url: string;
  image?: string;
  author?: string;
  publishedDate?: string;
  updatedDate?: string;
  tags?: string[];
}

export function generateMetaTags(meta: SEOMetadata) {
  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: meta.url,
      type: 'article',
      images: meta.image ? [{ url: meta.image }] : [],
      article: {
        publishedTime: meta.publishedDate,
        modifiedTime: meta.updatedDate,
        authors: meta.author ? [meta.author] : [],
        tags: meta.tags || [],
      },
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
      images: meta.image ? [meta.image] : [],
    },
  };
}

export function generateCacheHeaders(cacheTime: number = 3600) {
  return {
    'Cache-Control': `public, s-maxage=${cacheTime}, stale-while-revalidate=${cacheTime * 2}`,
  };
}

export async function generateSitemap(posts: any[]): Promise<string> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${baseUrl}/blog</loc>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>
  ${posts
    .map(
      (post) => `
  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${post.date}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join('')}
</urlset>`;

  return sitemap;
}

export async function generateRSS(posts: any[]): Promise<string> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const blogTitle = process.env.NEXT_PUBLIC_BLOG_TITLE || 'Kortex Blog';
  const blogDescription = process.env.NEXT_PUBLIC_BLOG_DESCRIPTION || 'A modern blogging platform';

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${blogTitle}</title>
    <link>${baseUrl}</link>
    <description>${blogDescription}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${posts
      .slice(0, 20)
      .map(
        (post) => `
    <item>
      <title>${post.title}</title>
      <link>${baseUrl}/blog/${post.slug}</link>
      <guid>${baseUrl}/blog/${post.slug}</guid>
      <description>${post.description}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
      <category>${post.tags.join(', ')}</category>
    </item>`
      )
      .join('')}
  </channel>
</rss>`;

  return rss;
}
