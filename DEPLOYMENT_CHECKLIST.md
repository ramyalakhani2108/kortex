# ✅ Cloudflare Deployment Checklist

## Before You Deploy

### Local Verification (5 minutes)

```bash
# 1. Navigate to project
cd /Users/ramyalakhani/Documents/kortex

# 2. Install dependencies (if not done)
npm install

# 3. Build the project
npm run build
# Expected output: ✓ Generating static pages (8/8)
# No errors should appear

# 4. Test build locally (optional)
npm start
# Visit http://localhost:3000
# Press Ctrl+C to stop
```

**Expected Result:** Build completes with ✅ SUCCESS

---

## Step 1: Prepare GitHub Repository

### If You Haven't Already:

```bash
# A. Initialize git (first time only)
git init

# B. Add all files
git add .

# C. Create initial commit
git commit -m "Initial commit: Kortex blogging platform"

# D. Create new repo on GitHub
# - Go to https://github.com/new
# - Name: kortex-blog
# - Public (for visibility) or Private (your choice)
# - Click "Create repository"
```

### Connect and Push to GitHub:

```bash
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/kortex-blog.git
git branch -M main
git push -u origin main

# Verify:
git remote -v
# Should show: origin https://github.com/YOUR_USERNAME/kortex-blog.git (fetch/push)
```

**✅ Checkpoint:** Repository visible on GitHub at `https://github.com/YOUR_USERNAME/kortex-blog`

---

## Step 2: Set Up Cloudflare Pages

### A. Create Cloudflare Account (if needed)

1. Go to https://dash.cloudflare.com
2. Click "Sign up" or "Log in"
3. Use your email or GitHub

### B. Connect to Cloudflare Pages

1. Go to **https://pages.cloudflare.com**
2. Click **"Create a project"**
3. Click **"Connect to Git"**
4. Click **"GitHub"** (or your provider)
5. Authorize Cloudflare to access your GitHub

### C. Select Repository

1. Find **"kortex-blog"** in the list
2. Click **"Begin setup"**

**✅ Checkpoint:** Repository selected in Cloudflare Pages

---

## Step 3: Configure Build Settings

### In Cloudflare Pages Build Settings:

Fill in exactly as shown:

```
Framework preset: Next.js
Build command: npm run build
Build output directory: .next
Root directory: / (leave empty/default)
```

### Add Environment Variables:

Click **"Add environment variable"** for each:

1. **Variable 1:**
   - Name: `NEXT_PUBLIC_API_URL`
   - Value: `https://kortex-blog.pages.dev`

2. **Variable 2:**
   - Name: `NEXT_PUBLIC_BLOG_TITLE`
   - Value: `Kortex`

3. **Variable 3:**
   - Name: `NEXT_PUBLIC_BLOG_DESCRIPTION`
   - Value: `A modern blogging platform`

**✅ Checkpoint:** Build settings and environment variables configured

---

## Step 4: Deploy!

1. Click **"Save and Deploy"**
2. Watch the deployment progress
3. Wait 2-3 minutes for build to complete
4. See green ✅ checkmark when done
5. Click the deployment URL

**Expected URL:** `https://kortex-blog.pages.dev`

**✅ Checkpoint:** Site is live and accessible

---

## Step 5: Verify Deployment

### Check Your Live Site:

- Homepage: https://kortex-blog.pages.dev ✅
- Blog listing: https://kortex-blog.pages.dev/blog ✅
- First post: https://kortex-blog.pages.dev/blog/welcome ✅
- Sitemap: https://kortex-blog.pages.dev/api/sitemap.xml ✅
- RSS: https://kortex-blog.pages.dev/api/rss.xml ✅

### In Browser DevTools (F12):

- [ ] No red errors in Console
- [ ] Styles load correctly
- [ ] Images display properly
- [ ] Navigation works
- [ ] Responsive on mobile

**✅ Checkpoint:** All pages working

---

## 🎉 You're Done!

Your Kortex blog is now:
- ✅ Live on the internet
- ✅ Globally distributed on Cloudflare edge
- ✅ Auto-deploying on every GitHub push
- ✅ Protected with HTTPS (free)
- ✅ Fast (< 100ms latency)
