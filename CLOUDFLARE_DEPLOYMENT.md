# 🚀 Deploy Kortex to Cloudflare Pages - Step by Step

## Prerequisites

Before starting, make sure you have:
- ✅ GitHub account (required for Cloudflare Pages)
- ✅ Cloudflare account (free at https://dash.cloudflare.com)
- ✅ Your Kortex project built and tested locally

---

## 🎯 Deployment Steps (3 Main Methods)

### METHOD 1: Via GitHub Integration (EASIEST - Recommended)

This method auto-deploys when you push to GitHub.

#### Step 1: Push Project to GitHub

```bash
cd /Users/ramyalakhani/Documents/kortex

# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Kortex blogging platform"

# Create a new repo on GitHub at https://github.com/new
# Name it: "kortex-blog"

# Add remote and push
git remote add origin https://github.com/YOUR_USERNAME/kortex-blog.git
git branch -M main
git push -u origin main
```

#### Step 2: Login to Cloudflare

1. Go to **https://pages.cloudflare.com**
2. Click **"Sign up"** or **"Log in"**
3. Use your Cloudflare account

#### Step 3: Connect GitHub Repository

1. On Cloudflare Pages, click **"Create a project"**
2. Click **"Connect to Git"**
3. Click **"GitHub"**
4. Authorize Cloudflare to access your GitHub account
5. Find and select **"kortex-blog"** repo
6. Click **"Begin setup"**

#### Step 4: Configure Build Settings

On the "Build settings" page, enter:

```
Framework preset: Next.js
Build command: npm run build
Build output directory: .next
```

**Environment variables:** Click **"Add environment variable"**
```
Name: NEXT_PUBLIC_API_URL
Value: https://your-site.pages.dev
```

Replace `your-site` with your desired subdomain.

#### Step 5: Deploy!

1. Click **"Save and Deploy"**
2. Wait 2-3 minutes for build to complete
3. You'll see a green ✅ when done
4. Your site is live at: **https://your-site.pages.dev**

**That's it! Every time you push to GitHub, it auto-deploys.**

---

### METHOD 2: Wrangler CLI (For Advanced Users)

Use this if you prefer manual control.

#### Step 1: Install Wrangler

```bash
npm install -g wrangler
```

#### Step 2: Login to Cloudflare

```bash
wrangler login
```

This opens a browser to authorize. Click **"Allow"**.

#### Step 3: Build Your Project

```bash
cd /Users/ramyalakhani/Documents/kortex
npm run build
```

#### Step 4: Deploy

```bash
wrangler pages deploy .next
```

#### Step 5: Verify Deployment

```bash
# Check deployment status
wrangler pages project list

# Your URL will be shown
# https://project-name.pages.dev
```

**To deploy again in future:**
```bash
npm run build
wrangler pages deploy .next
```

---

### METHOD 3: Direct Upload (Without GitHub)

Use this for quick testing without GitHub.

#### Step 1: Build Project

```bash
cd /Users/ramyalakhani/Documents/kortex
npm run build
```

#### Step 2: Go to Cloudflare Pages

Visit **https://pages.cloudflare.com**

#### Step 3: Create Direct Upload Project

1. Click **"Create a project"**
2. Click **"Direct upload"**
3. Give it a name: `kortex-blog`
4. Click **"Create project"**

#### Step 4: Upload .next Folder

1. Download the **`.next`** folder from your local machine
2. Drag and drop it into the Cloudflare upload area
3. Click **"Deploy"**

**Note:** This method doesn't auto-update. You must manually re-upload each time you make changes.

---

## 📋 Complete Step-by-Step for Method 1 (GitHub - RECOMMENDED)

### Prerequisites Setup

```bash
# 1. Navigate to project
cd /Users/ramyalakhani/Documents/kortex

# 2. Verify build works
npm run build
# Should complete with: ✓ Generating static pages (8/8)

# 3. Check everything is committed (create .gitignore if needed)
git status
```

### GitHub Setup

```bash
# 4. Initialize git repo
git init
git add .
git commit -m "Initial commit: Kortex blog platform"

# 5. Create new repo on https://github.com/new
#    - Name: kortex-blog
#    - Description: "A modern blogging platform with Vinext, MDX, and MySQL"
#    - Public or Private (your choice)
#    - Don't add README (we have one)

# 6. Add remote and push (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/kortex-blog.git
git branch -M main
git push -u origin main

# Verify with:
git remote -v
# Should show: origin https://github.com/YOUR_USERNAME/kortex-blog.git (fetch/push)
```

### Cloudflare Setup

```
1. Visit https://pages.cloudflare.com
2. Click "Create a project"
3. Select "Connect to Git"
4. Click "GitHub"
5. Authorize Cloudflare
6. Select "kortex-blog" repository
7. Click "Begin setup"

Build Settings:
- Framework preset: Next.js
- Build command: npm run build
- Build output directory: .next
- Root directory: / (default)

Environment Variables (Add):
- NEXT_PUBLIC_API_URL = https://kortex-blog.pages.dev
- NEXT_PUBLIC_BLOG_TITLE = Kortex
- NEXT_PUBLIC_BLOG_DESCRIPTION = A modern blogging platform

8. Click "Save and Deploy"
9. Wait 2-3 minutes for build
10. See green ✅ checkmark
11. Click the deployment URL to view your site
```

---

## 🔧 Configuration Files

These files are already in your project and will work with Cloudflare:

✅ `next.config.js` - Configured for edge compatibility
✅ `tsconfig.json` - TypeScript ready
✅ `package.json` - All scripts defined
✅ `.env.local` - Environment variables

### Optional: Create `wrangler.toml` (For Wrangler CLI)

If using Wrangler, create this file:

```toml
name = "kortex-blog"
type = "javascript"
account_id = "YOUR_ACCOUNT_ID"
workers_dev = true
route = ""
zone_id = ""
```

---

## 📊 Verification Checklist

After deployment, verify:

- [ ] Site loads at https://your-site.pages.dev
- [ ] Home page displays with featured posts
- [ ] Blog listing page works (/blog)
- [ ] Individual posts load (/blog/welcome)
- [ ] Sitemap accessible (/api/sitemap.xml)
- [ ] RSS feed works (/api/rss.xml)
- [ ] Health check responds (/api/health)
- [ ] Images and styles display correctly
- [ ] Mobile responsive (test on phone)
- [ ] No console errors (dev tools F12)

---

## 🎯 Custom Domain Setup (Optional)

After deployment, connect your own domain:

### With Cloudflare Nameservers

1. Go to **Cloudflare Dashboard** > **Pages**
2. Select your **kortex-blog** project
3. Go to **Settings**
4. Under **Custom Domain**, click **"Setup a custom domain"**
5. Enter your domain: `myblog.com`
6. Click **"Activate domain"**
7. Update your domain's nameservers to Cloudflare's:
   ```
   - ns1.cloudflare.com
   - ns2.cloudflare.com
   - ns3.cloudflare.com
   - ns4.cloudflare.com
   ```

### Without Cloudflare Nameservers

1. Create a **CNAME record** at your domain registrar:
   ```
   Name: www
   Type: CNAME
   Value: kortex-blog.pages.dev
   ```

2. Also create **A record** pointing to Cloudflare IP (shown in Pages settings)

---

## 🔄 Continuous Deployment (Auto-Updates)

With GitHub integration, deployment is automatic:

```bash
# Make changes locally
vim content/blog/new-post.mdx

# Commit and push
git add .
git commit -m "Add new blog post"
git push

# Cloudflare automatically:
# 1. Detects the push
# 2. Runs: npm run build
# 3. Deploys the new version
# 4. Your site updates within 2-3 minutes
```

**Watch your deployment:**
1. Go to **Cloudflare Pages** > **kortex-blog**
2. Click **"Deployments"** tab
3. See status updates in real-time

---

## 🚨 Troubleshooting

### Build Fails on Cloudflare

**Error: "Build script failed"**

1. Check build logs in Cloudflare dashboard
2. View the error message
3. Common fixes:
   ```bash
   # Clear cache and rebuild locally first
   rm -rf .next
   npm install
   npm run build
   
   # If that works, commit and push to GitHub
   git add .
   git commit -m "Fix build"
   git push
   ```

### Site Shows 404 Errors

1. Check that `.next` folder is deployed correctly
2. Verify `next.config.js` is in project root
3. Check environment variables are set in Cloudflare

### Environment Variables Not Working

1. Go to **Cloudflare Pages** > **kortex-blog**
2. Click **"Settings"**
3. Scroll to **"Environment variables"**
4. Verify all variables are set:
   - `NEXT_PUBLIC_API_URL`
   - `NEXT_PUBLIC_BLOG_TITLE`
   - `NEXT_PUBLIC_BLOG_DESCRIPTION`
5. Redeploy: push a dummy commit or use "Retry deployment"

### Slow Build Times

- Normal: 1-3 minutes for first build
- Subsequent: Usually 30-60 seconds
- If slower: Check Cloudflare build logs

---

## 📈 Monitor Your Site

After deployment, monitor with:

### Cloudflare Analytics
1. **Pages Dashboard** > **kortex-blog**
2. **Analytics** tab shows:
   - Page views
   - Request types
   - Errors
   - Response times

### Custom Analytics
Add Google Analytics or similar:
```tsx
// Add to app/layout.tsx
<script async src="https://www.googletagmanager.com/gtag/js?id=G-YOUR_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-YOUR_ID');
</script>
```

---

## 🎉 You're Live!

Your blog is now on Cloudflare Pages! 

### Next Steps:
1. ✅ Share your blog URL
2. ✅ Create more posts (just push to GitHub)
3. ✅ Add custom domain (optional)
4. ✅ Setup analytics (optional)
5. ✅ Promote your content on social media

---

## 📚 Useful Links

- **Cloudflare Pages Docs:** https://developers.cloudflare.com/pages/
- **Next.js on Cloudflare:** https://developers.cloudflare.com/pages/framework-guides/nextjs/
- **Custom Domains:** https://developers.cloudflare.com/pages/configuration/custom-domain/
- **Environment Variables:** https://developers.cloudflare.com/pages/configuration/build-configuration/

---

## 🎯 Quick Reference

| Action | Command |
|--------|---------|
| Build locally | `npm run build` |
| Test locally | `npm run dev` |
| Deploy via Wrangler | `wrangler pages deploy .next` |
| Create new blog post | Create file in `content/blog/` and push to GitHub |
| Auto-redeploy | Just push to GitHub |
| View deployments | Cloudflare Pages dashboard > Deployments |

---

**Your Kortex blog is now globally distributed on Cloudflare! 🌍**

Questions? Check the [official Cloudflare Pages docs](https://developers.cloudflare.com/pages/)
