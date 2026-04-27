import { getAllPosts } from '@/lib/mdx';
import { generateSitemap } from '@/lib/seo';

export async function GET() {
  const posts = await getAllPosts();
  const sitemap = await generateSitemap(posts);

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
    },
  });
}
