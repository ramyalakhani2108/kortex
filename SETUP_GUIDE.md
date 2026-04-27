# Kortex Blog - Complete Setup & Deployment Guide

## ✅ What's Been Installed

### Core Framework
- **Vinext/Next.js 14.2** - Edge-native, production-ready
- **React 18.3** - Latest React with Server Components
- **TypeScript** - Full type safety

### Content & Rendering
- **MDX Support** - Markdown + React Components
  - `@next/mdx` for compilation
  - `next-mdx-remote` for runtime rendering
  - `remark-gfm` for GitHub Flavored Markdown
  - `rehype-highlight` for syntax highlighting
- **gray-matter** - YAML frontmatter parsing

### Styling
- **Tailwind CSS 3.4** - Utility-first styling
- **Autoprefixer** - Browser compatibility

### Database (Optional)
- **mysql2** - MySQL client for MAMP connection
- **dotenv** - Environment variable management

### Development
- **ESLint** - Code linting
- **Prettier** - Code formatting (configured)

---

## 📁 Project Structure

```
kortex/
├── app/                              # Next.js 14 app directory
│   ├── layout.tsx                   # Root layout with navigation
│   ├── page.tsx                     # Home page with featured posts
│   ├── blog/
│   │   ├── page.tsx                 # Blog listing page
│   │   ├── [slug]/
│   │   │   └── page.tsx             # Dynamic blog post page
│   │   └── [...catch].tsx           # Fallback 404
│   ├── api/
│   │   ├── sitemap.xml.ts           # Dynamic sitemap generation
│   │   ├── rss.xml.ts               # Dynamic RSS feed
│   │   └── health.ts                # Health check endpoint
│   └── globals.css                  # Tailwind directives + MDX styling
│
├── content/
│   └── blog/                        # MDX blog posts (version controlled)
│       ├── welcome.mdx              # Welcome post
│       ├── getting-started.mdx      # Getting started guide
│       └── nodejs-api.mdx           # Example: Node.js API tutorial
│
├── lib/
│   ├── mdx.ts                       # MDX parsing & post loading utilities
│   ├── db.ts                        # MySQL connection pool & utilities
│   ├── seo.ts                       # SEO meta tag generation
│   └── cache.ts                     # Cache header utilities
│
├── public/                          # Static assets (images, fonts, etc)
│
├── scripts/
│   └── setup-db.js                  # Database initialization script
│
├── .env.local                       # Local environment config (dev only)
├── .gitignore                       # Git ignore rules
├── next.config.js                   # Next.js configuration
├── tsconfig.json                    # TypeScript configuration
├── tailwind.config.js               # Tailwind CSS configuration
├── postcss.config.js                # PostCSS configuration
├── package.json                     # Dependencies & scripts
└── README.md                        # This file
```

---

## 🚀 Quick Start

### Development
```bash
npm run dev
```
Server runs at `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

### Database Setup (Optional)
Ensure MAMP is running on port 8889, then:
```bash
npm run db:setup
```

---

## 📝 Creating Blog Posts

### Step 1: Create MDX File
Create a new file in `/content/blog/my-post.mdx`:

```mdx
---
title: "Post Title"
date: "2026-04-27"
description: "Brief description"
tags: ["tag1", "tag2"]
---

# Your Content

Write in **Markdown** or add React components!
```

### Step 2: Slug Generation
- Filename: `my-post.mdx`
- URL: `http://localhost:3000/blog/my-post`

### Step 3: Frontmatter Fields
- `title` (required) - Post title
- `date` (required) - ISO 8601 format (2026-04-27)
- `description` (required) - SEO description, shown in listings
- `tags` (optional) - Array of tag strings for categorization

### Step 4: MDX Features
```mdx
# Markdown Works
- Lists
- Code blocks with syntax highlighting
- **Bold**, *italic*, `inline code`

# Components
export const Alert = ({children}) => (
  <div className="bg-blue-100 p-4 rounded">
    {children}
  </div>
);

<Alert>This is a custom component!</Alert>
```

---

## 🔗 Routes & Endpoints

### Public Routes
- `/` - Home page (featured posts + features)
- `/blog` - Blog listing (all posts, tag filtering)
- `/blog/[slug]` - Individual post page
- `/api/sitemap.xml` - XML sitemap (SEO)
- `/api/rss.xml` - RSS feed (podcasters, readers)
- `/api/health` - Health check endpoint

### Features
- **Dynamic Routing** - Post URLs auto-generated from filenames
- **Post Navigation** - Previous/Next post links
- **Social Sharing** - Twitter and LinkedIn share buttons
- **SEO Meta Tags** - OpenGraph, Twitter cards, canonical URLs
- **Static Generation** - All posts pre-rendered at build time

---

## 🗄️ Database Setup (MAMP)

### Prerequisites
- MAMP running locally
- MySQL on port 8889
- Default credentials: `root`/`root`

### Initialize Database
```bash
npm run db:setup
```

### What Gets Created
**Tables:**
- `posts` - Blog post metadata (slug, title, views, etc.)
- `comments` - Reader comments (optional)

### Environment Variables
Update `.env.local`:
```
DB_HOST=localhost
DB_PORT=8889
DB_USER=root
DB_PASSWORD=root
DB_NAME=kortex_blog
```

### Optional Database Features (Future)
- Track post view counts
- Store comments (with moderation)
- Manage author metadata
- Schedule posts (date-based publishing)

**Note:** Per spec, database is OPTIONAL and dev-only. Production uses file-based content.

---

## 🌐 Deployment

### Option 1: Cloudflare Pages (Recommended)
```bash
# Prerequisites
npm install -g wrangler

# Build
npm run build

# Deploy
wrangler pages deploy .next
```

**Benefits:**
- Edge-native performance (globally distributed)
- Free tier available
- Built-in caching
- Automatic HTTPS
- Compatible with our Next.js config

### Option 2: Vercel
1. Push code to GitHub
2. Connect repo to Vercel
3. Deploy automatically on push

### Option 3: Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm ci && npm run build
CMD ["npm", "start"]
```

### Environment Variables for Production
```
NEXT_PUBLIC_BLOG_TITLE=Kortex
NEXT_PUBLIC_BLOG_DESCRIPTION=A modern blogging platform
NEXT_PUBLIC_API_URL=https://yourdomain.com
```

---

## ⚙️ Configuration

### next.config.js
- Enables MDX page extensions
- Ignores TypeScript errors in build (can be stricter)
- Ready for Cloudflare Pages

### tailwind.config.js
- Extends default theme (customize colors, fonts)
- Content scanning for `/app/` directory

### tsconfig.json
- Strict mode disabled (relax for gradual typing)
- Isolated modules for SWC compiler
- Path alias `@/*` for imports

---

## 📊 SEO & Analytics

### Built-In SEO
- ✅ Dynamic meta titles & descriptions
- ✅ OpenGraph tags for social sharing
- ✅ Twitter Card support
- ✅ Canonical URLs
- ✅ Automatic sitemap generation
- ✅ RSS feed for subscribers
- ✅ Structured data ready

### Analytics (Optional)
Add any provider:
```javascript
// In app/layout.tsx
<script async src="https://cdn.example.com/analytics.js"></script>
```

### RSS Feed
- Available at `/api/rss.xml`
- Include in your site: `<link rel="alternate" type="application/rss+xml" href="/api/rss.xml">`

---

## 🐛 Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### Posts Not Showing
- Ensure MDX files are in `/content/blog/`
- Check frontmatter is valid YAML between `---` markers
- Verify file extension is `.mdx` or `.md`

### Database Connection Error
```bash
# Check MAMP is running on port 8889
# Verify .env.local credentials
lsof -i :8889
```

### Slow Build
- Check number of posts (pre-renders all at build time)
- Clear `.next` directory
- Ensure sufficient disk space

---

## 📚 Learning Resources

- [Next.js 14 Docs](https://nextjs.org/docs)
- [MDX Documentation](https://mdxjs.com/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Markdown Guide](https://www.markdownguide.org/)

---

## 🎯 Future Enhancements

### Phase 2 (When Needed)
- [ ] Admin dashboard for post management
- [ ] Comment system with moderation
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Post scheduling
- [ ] Analytics dashboard
- [ ] Social media integration

### Phase 3 (Scale)
- [ ] Multi-author support
- [ ] Content versioning
- [ ] Custom domains per author
- [ ] Premium features

---

## 📝 License

MIT - Feel free to use this for any project!

---

## 🎉 You're Ready!

1. **Run locally:** `npm run dev`
2. **Create posts:** Add MDX files to `/content/blog/`
3. **Deploy:** Use Cloudflare Pages, Vercel, or Docker
4. **Share:** Copy RSS link or deploy your blog!

Happy blogging! 🚀
