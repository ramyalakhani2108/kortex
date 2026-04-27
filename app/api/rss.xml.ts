import { getAllPosts } from '@/lib/mdx';
import { generateRSS } from '@/lib/seo';

export async function GET() {
  const posts = await getAllPosts();
  const rss = await generateRSS(posts);

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=7200',
    },
  });
}
