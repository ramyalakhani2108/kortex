# 🚀 START HERE: Deploy Your Kortex Blog to Cloudflare

> **Everything you need to deploy your blog in 10 minutes**

---

## ✅ Before You Start

Make sure you have:
- [x] GitHub account (https://github.com) - Free
- [x] Cloudflare account (https://dash.cloudflare.com) - Free
- [x] Project built locally ✅ (Already done!)

---

## 📋 The 3-Step Process

### Step 1️⃣: Verify Local Build (2 min)

```bash
cd /Users/ramyalakhani/Documents/kortex
npm run build
```

**Expected Output:**
```
✓ Compiled successfully
✓ Generating static pages (8/8)
```

If you see this ✅ → Continue to Step 2

---

### Step 2️⃣: Push to GitHub (3 min)

#### First time setup:

```bash
# Initialize git
git init
git add .
git commit -m "Initial commit: Kortex blog"

# Create repo on GitHub at https://github.com/new
# Name: kortex-blog
# Click "Create repository"

# Replace YOUR_USERNAME with your GitHub username
git remote add origin https://github.com/YOUR_USERNAME/kortex-blog.git
git branch -M main
git push -u origin main
```

**Expected Result:** Code visible at `https://github.com/YOUR_USERNAME/kortex-blog` ✅

---

### Step 3️⃣: Deploy on Cloudflare (5 min)

1. **Visit:** https://pages.cloudflare.com

2. **Click:** "Create a project"

3. **Select:** "Connect to Git" → "GitHub"

4. **Authorize** Cloudflare to access your GitHub

5. **Select repository:** "kortex-blog"

6. **Click:** "Begin setup"

7. **Enter build settings:**
   ```
   Framework preset:       Next.js
   Build command:          npm run build
   Build output directory: .next
   Root directory:         (leave empty)
   ```

8. **Add environment variables** (Click "Add environment variable" 3 times):

   **Variable 1:**
   ```
   Name:  NEXT_PUBLIC_API_URL
   Value: https://kortex-blog.pages.dev
   ```

   **Variable 2:**
   ```
   Name:  NEXT_PUBLIC_BLOG_TITLE
   Value: Kortex
   ```

   **Variable 3:**
   ```
   Name:  NEXT_PUBLIC_BLOG_DESCRIPTION
   Value: A modern blogging platform
   ```

9. **Click:** "Save and Deploy"

10. **Wait 2-3 minutes** ⏳

11. **See green ✅** → Your blog is LIVE! 🎉

---

## ✨ Verify Deployment

Visit these URLs to verify everything works:

| URL | Expected |
|-----|----------|
| `https://kortex-blog.pages.dev` | Homepage with featured posts |
| `https://kortex-blog.pages.dev/blog` | Blog listing page |
| `https://kortex-blog.pages.dev/blog/welcome` | First blog post |
| `https://kortex-blog.pages.dev/api/sitemap.xml` | XML sitemap |
| `https://kortex-blog.pages.dev/api/rss.xml` | RSS feed |

All pages working? ✅ **Deployment successful!**

---

## 🔄 Continuous Deployment (The Magic!)

Now that you're deployed, you have **automatic deployment** on every git push:

```bash
# Create a new blog post
cat > content/blog/my-post.mdx << 'END'
---
title: "My First Post"
date: "2026-04-28"
description: "My blog is live!"
tags: ["first", "cloudflare"]
---

# My First Post

This deployed automatically when I pushed to GitHub!
END

# Commit and push
git add content/blog/my-post.mdx
git commit -m "Add new post"
git push

# Within 2-3 minutes, your post is LIVE at:
# https://kortex-blog.pages.dev/blog/my-post
```

---

## 📚 Need More Help?

Choose which guide fits your needs:

| Need | Read |
|------|------|
| Quick 10-min deploy | `CLOUDFLARE_QUICK_REFERENCE.txt` |
| Step-by-step checklist | `DEPLOYMENT_CHECKLIST.md` |
| Complete detailed guide | `DEPLOYMENT_SUMMARY.txt` |
| Advanced troubleshooting | `CLOUDFLARE_DEPLOYMENT.md` |
| Getting started setup | `SETUP_GUIDE.md` |

---

## 🎯 Common Questions

**Q: What if the build fails?**
A: Run `npm run build` locally to debug, fix errors, then `git push`

**Q: How do I update my blog?**
A: Create/edit files in `content/blog/`, then `git push` - auto-deploys in 2-3 min!

**Q: Can I use my own domain?**
A: Yes! Go to Cloudflare Pages > Settings > Custom domains

**Q: Will this cost money?**
A: No! Cloudflare Pages free tier includes unlimited deployments, bandwidth, and SSL

**Q: How do I add posts?**
A: Add `.mdx` files to `content/blog/` directory and `git push`

---

## 🚀 Your Deployment is Ready!

You have everything you need:
- ✅ Project built and tested
- ✅ All documentation ready
- ✅ GitHub integration ready
- ✅ Cloudflare credentials ready
- ✅ Environment variables documented

**Start with Step 1 above and you'll be live in 10 minutes!** 🎉

---

## 📞 If Something Goes Wrong

**Error 1: "npm run build fails"**
→ Fix locally first, verify with `npm run build`, then git push

**Error 2: "404 on all pages"**
→ Check build output directory is set to `.next` in Cloudflare

**Error 3: "Styles not showing"**
→ Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)

**Error 4: "Build succeeded but site shows old version"**
→ Hard refresh your browser or wait 5 minutes for cache clear

---

## 🎊 You've Got This! 

Your blog deployment is just 3 steps away. Follow the process above and you'll be live on the internet in under 10 minutes with a globally distributed, free, secure blog!

**Let's go! 🚀**

---

**Next:** Follow the 3 steps above, starting with Step 1
**Questions?** Check the detailed guides in the documentation folder
**Success!** Your blog will be live at `https://kortex-blog.pages.dev` 🌍
