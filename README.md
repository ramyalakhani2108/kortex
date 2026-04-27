# Kortex Blog

A modern blogging platform built with:
- **Vinext/Next.js 14** - Edge-native framework
- **MDX** - Component-enhanced markdown
- **MySQL** - Optional database for metadata
- **Tailwind CSS** - Utility-first styling
- **Cloudflare Ready** - Edge deployment support

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`

## Database Setup

To enable MySQL features:

1. Ensure MAMP is running on port 8889
2. Update `.env.local` with your MySQL credentials
3. Run: `npm run db:setup`

## Project Structure

- `/app` - Next.js routes and pages
- `/content/blog` - MDX blog posts
- `/lib` - Utilities (MDX, DB, SEO)
- `/scripts` - Database scripts

## Features

- ✅ MDX blog posts with syntax highlighting
- ✅ Dynamic routing (`/blog/[slug]`)
- ✅ SEO optimized (sitemap, RSS, meta tags)
- ✅ MySQL integration (optional)
- ✅ Edge caching ready
- ✅ Admin dashboard (optional)

## Deploy to Cloudflare

See `next.config.js` for Cloudflare Pages compatibility.
