# 🚀 Quick Start Guide - Kortex Blog

## In 2 Minutes

### 1. Start Development Server
```bash
cd /Users/ramyalakhani/Documents/kortex
npm run dev
```
Open browser: **http://localhost:3000** ✅

### 2. Explore the Blog
- Home page with featured posts
- Blog listing: http://localhost:3000/blog
- First post: http://localhost:3000/blog/welcome

### 3. Create Your First Post
Create file: `content/blog/my-first-post.mdx`

```mdx
---
title: "My First Post"
date: "2026-04-27"
description: "This is my first post"
tags: ["first", "blog"]
---

# Hello World!

This is my content written in **Markdown**.
```

Refresh browser → Your post appears instantly! 🎉

---

## Test the Features

### SEO Endpoints
- **Sitemap:** http://localhost:3000/api/sitemap.xml
- **RSS Feed:** http://localhost:3000/api/rss.xml
- **Health:** http://localhost:3000/api/health

### Blog Features
- Post navigation (Previous/Next)
- Tag filtering
- Social sharing buttons
- Responsive design (mobile-friendly)
- Syntax highlighting for code blocks

---

## Next: Deploy to Production

### Option 1: Cloudflare Pages (Free, Fast)
```bash
npm run build
# Go to https://pages.cloudflare.com
# Deploy the .next folder
```

### Option 2: Vercel (Free, Easy)
```bash
# Push code to GitHub
# Connect repo at https://vercel.com
# Auto-deploys on every push
```

### Option 3: Docker (Self-Hosted)
```bash
npm run build
docker build -t kortex .
docker run -p 3000:3000 kortex
```

---

## Optional: Add Database (MAMP)

If MAMP is running on port 8889:
```bash
npm run db:setup
```

This creates tables for:
- Storing post metadata
- Managing comments
- Tracking views

---

## Key Files

| File | Purpose |
|------|---------|
| `content/blog/` | Your markdown posts |
| `app/page.tsx` | Home page |
| `app/blog/page.tsx` | Blog listing |
| `app/blog/[slug]/page.tsx` | Individual posts |
| `lib/mdx.ts` | Post loading utilities |
| `.env.local` | Configuration |

---

## Stop the Server

Press `Ctrl+C` in terminal

---

## Need Help?

- **Setup:** Read `SETUP_GUIDE.md`
- **Deploy:** Check deployment section above
- **Create Posts:** See `content/blog/getting-started.mdx`
- **Customize:** Edit `app/layout.tsx` for branding

---

## What's Included

✅ 3 sample posts (welcome, getting-started, nodejs-api)
✅ Blog listing with tags
✅ Post detail pages with navigation
✅ SEO optimization (sitemap, RSS)
✅ Responsive design (Tailwind CSS)
✅ Optional MySQL support
✅ Production-ready build
✅ Cloudflare Pages ready

---

## Development Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
npm run db:setup # Initialize MySQL database
```

---

**Now go create something awesome!** 🎉

Open http://localhost:3000 and start blogging 📝
