# Vercel Deployment Guide - Leo Loves Travel Backend

## Quick Deployment Steps

### 1. Push to GitHub/GitLab

If not already done:

```bash
git add .
git commit -m "Add Vercel configuration for deployment"
git push origin main
```

### 2. Deploy to Vercel

#### Option A: Using Vercel Dashboard (Easiest)

1. Go to https://vercel.com/dashboard
2. Click **"Add New..." → "Project"**
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Other
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

5. Click **"Deploy"**

#### Option B: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel --prod
```

### 3. Add Environment Variables

In Vercel Dashboard → Settings → Environment Variables, add:

**Required:**
- `NODE_ENV` = `production`
- `DATABASE_URL` = `your-supabase-connection-string`
- `SUPABASE_URL` = `https://sbldffwobepduazcbumw.supabase.co`
- `SUPABASE_ANON_KEY` = `your-supabase-anon-key`
- `SUPABASE_SERVICE_ROLE_KEY` = `your-supabase-service-key`

**For Story Teller features:**
- `OPENAI_API_KEY` = `your-openai-api-key`
- `ELEVENLABS_API_KEY` = `your-elevenlabs-api-key`

**Optional (if you use):**
- `SESSION_SECRET` = `your-session-secret`
- `STRIPE_SECRET_KEY` = `your-stripe-key`
- Any other API keys your app uses

After adding variables, redeploy: Deployments → Click three dots → Redeploy

### 4. Get Your Vercel URL

After deployment, you'll get a URL like:
- `https://vietnam-explorer.vercel.app`
- Or your custom domain

### 5. Update Mobile App Configuration

1. Open: `client/src/lib/apiConfig.ts`

2. Update line 12:
```typescript
const PRODUCTION_SERVER = 'https://your-actual-vercel-url.vercel.app';
```

Replace with your actual Vercel URL!

3. Rebuild mobile app:
```bash
npm run mobile:sync
```

4. Run in Android Studio (green play button ▶)

---

## Important Notes for Vercel

### ⚠️ Timeout Limitations

**Free Tier:**
- 10 second timeout for serverless functions
- Story Teller might timeout if OpenAI/ElevenLabs take too long

**Pro Tier ($20/month):**
- 60 second timeout
- Should work fine for all features

### Solutions if Story Teller Times Out:

**Option 1:** Upgrade to Vercel Pro
- Go to Settings → General → Plan
- Upgrade to Pro ($20/month)
- Get 60-second function timeout

**Option 2:** Optimize API calls
- Use streaming responses
- Implement client-side retries
- Cache results

**Option 3:** Use different hosting for backend
- Render.com (free, no timeout limits)
- Railway.app ($5/month credit)

---

## Testing Your Deployment

### Test Backend API:

Visit: `https://your-vercel-url.vercel.app/api/health`

Should return: `{"status":"ok"}` or similar

### Test Story Teller:

1. Open your mobile app
2. Navigate to Stories tab
3. Enter a location
4. Click "Discover Stories"

If it works → ✅ All good!
If timeout → ⚠️ Consider Vercel Pro or alternative hosting

---

## Troubleshooting

### Build Fails on Vercel

**Check:**
- All dependencies in `package.json`
- Build command is correct: `npm run build`
- TypeScript compiles: Run `npm run check` locally

### Mobile App Can't Connect

**Check:**
1. Vercel URL is correct in `apiConfig.ts`
2. CORS is enabled on backend
3. Environment variables are set in Vercel
4. Rebuild mobile app after config change

### Story Teller Returns 504 Timeout

**Solution:**
- Upgrade to Vercel Pro for 60s timeout
- Or deploy backend to Render.com instead

---

## Custom Domain (Optional)

1. Go to Vercel Dashboard → Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions
4. Update `apiConfig.ts` with custom domain
5. Rebuild mobile app

---

## Continuous Deployment

Every time you push to GitHub:
- Vercel automatically deploys
- Mobile app needs rebuild: `npm run mobile:sync`
- Run in Android Studio to test

---

## Cost Summary

**Vercel Free:**
- ✅ Unlimited deployments
- ✅ 100GB bandwidth/month
- ⚠️ 10s function timeout (might not work for Story Teller)

**Vercel Pro ($20/month):**
- ✅ 60s function timeout (recommended for Story Teller)
- ✅ 1TB bandwidth
- ✅ Priority support

---

You're all set! Deploy to Vercel and update your mobile app config! 🚀
