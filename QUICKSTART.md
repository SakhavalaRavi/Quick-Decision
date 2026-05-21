# Quick Start Guide - Decision Helper

## 🚀 Get Your Site Live in 30 Minutes

### Step 1: Install Node.js (5 minutes)

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the LTS version (recommended)
3. Run the installer
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install Dependencies (2 minutes)

Open terminal in your project folder and run:
```bash
npm install
```

### Step 3: Test Locally (3 minutes)

```bash
npm run dev
```

Open your browser to `http://localhost:3000`

You should see your Decision Helper homepage! 🎉

### Step 4: Push to GitHub (5 minutes)

1. Create a new repository on [GitHub](https://github.com/new)
2. Name it "decision-helper"
3. Run these commands:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/decision-helper.git
git push -u origin main
```

### Step 5: Deploy to Vercel (5 minutes)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your "decision-helper" repository
5. Click "Deploy"

**That's it!** Your site is now live! 🎊

You'll get a URL like: `https://decision-helper-xyz.vercel.app`

### Step 6: Apply for Google AdSense (10 minutes setup + wait time)

**Wait 1-2 weeks before applying** to build some content and traffic.

When ready:

1. Go to [google.com/adsense](https://www.google.com/adsense)
2. Click "Get Started"
3. Enter your Vercel URL
4. Fill in your information
5. Copy your AdSense publisher ID (ca-pub-XXXXXXXX)
6. Update `app/layout.tsx` line 62:
   ```typescript
   src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-YOUR-ID-HERE"
   ```
7. Push changes to GitHub (Vercel auto-deploys)

## 📝 Before Applying for AdSense

Do these things first:

1. **Add More Blog Posts** (aim for 10-15)
   - Edit `app/blog/page.tsx` to add more posts
   - Create new blog post pages in `app/blog/[slug]/page.tsx`

2. **Get Some Traffic**
   - Share on social media
   - Tell friends and family
   - Post in relevant forums
   - Aim for 50-100 daily visitors

3. **Let Site Age**
   - Wait at least 1-2 weeks
   - Google prefers established sites

## 🎯 Tips for Fast AdSense Approval

✅ **Do:**
- Add quality, original content regularly
- Keep site professional and clean
- Respond to any Google feedback quickly
- Be patient (approval takes 1-2 weeks)

❌ **Don't:**
- Copy content from other sites
- Apply too early (wait for traffic)
- Have broken links or errors
- Use prohibited content

## 🆘 Troubleshooting

**"npm: command not found"**
- Install Node.js from nodejs.org

**"Port 3000 already in use"**
- Close other apps using port 3000
- Or use: `npm run dev -- -p 3001`

**Build errors**
- Delete `node_modules` folder
- Delete `package-lock.json`
- Run `npm install` again

**Vercel deployment fails**
- Check build logs in Vercel dashboard
- Ensure all files are committed to GitHub
- Try running `npm run build` locally first

## 📞 Need Help?

- Check `DEPLOYMENT.md` for detailed instructions
- Check `SEO_CHECKLIST.md` for SEO tips
- Review Next.js docs: [nextjs.org/docs](https://nextjs.org/docs)
- Review Vercel docs: [vercel.com/docs](https://vercel.com/docs)

## 🎉 You're All Set!

Your Decision Helper app is ready to help people make better decisions!

Next steps:
1. ✅ Site is live
2. 📝 Add more blog content
3. 📊 Monitor traffic
4. 💰 Apply for AdSense
5. 🚀 Grow your audience

Good luck! 🍀
