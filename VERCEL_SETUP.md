# Vercel Deployment Setup Guide

## Understanding DEPLOYMENT_NOT_FOUND Error

The `DEPLOYMENT_NOT_FOUND` error occurs when GitHub Actions tries to deploy to a Vercel project that doesn't exist or can't be found.

## Root Cause

This error happens because:
1. **The Vercel project hasn't been created yet** - The workflow assumes the project exists
2. **Incorrect project/org IDs** - The IDs in GitHub secrets don't match your Vercel project
3. **Project not linked** - The repository isn't properly connected to Vercel
4. **Missing project initialization** - Vercel needs the project to be created first before CI/CD can deploy

## Solution: Two-Step Process

### Step 1: Create Vercel Project (One-Time Setup)

1. **Go to Vercel Dashboard:**
   - Visit https://vercel.com/new
   - Sign in with your GitHub account

2. **Import Your Repository:**
   - Click "Import Project"
   - Select `Analyticsbyanita/exequonapp`
   - Click "Import"

3. **Configure Project Settings:**
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (default)
   - **Build Command:** `npm run build` (or leave default)
   - **Install Command:** `npm install --legacy-peer-deps`
   - **Output Directory:** `.next` (default)

4. **Add Environment Variables:**
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Generate with: `openssl rand -base64 32`
   - `OPENAI_API_KEY` - Your OpenAI API key
   - `STRIPE_SECRET_KEY` - Your Stripe secret key (if using billing)
   - `NEXT_PUBLIC_APP_URL` - Your Vercel deployment URL (e.g., `https://exequonapp.vercel.app`)

5. **Deploy:**
   - Click "Deploy" to create the project
   - Wait for the first deployment to complete

### Step 2: Get Vercel Credentials

1. **Get VERCEL_TOKEN:**
   - Go to https://vercel.com/account/tokens
   - Click "Create Token"
   - Name it "GitHub Actions"
   - Copy the token (you'll only see it once!)

2. **Get VERCEL_ORG_ID:**
   - Go to your Vercel project settings
   - Or visit: https://vercel.com/[your-username]/settings/general
   - The Org ID is in the URL or under "Team ID"

3. **Get VERCEL_PROJECT_ID:**
   - Go to your project settings: https://vercel.com/[your-username]/exequonapp/settings/general
   - Scroll to "Project ID" section
   - Copy the Project ID

### Step 3: Add Secrets to GitHub

1. Go to: https://github.com/Analyticsbyanita/exequonapp/settings/secrets/actions

2. Add these secrets:
   - `VERCEL_TOKEN` - The token from Step 2.1
   - `VERCEL_ORG_ID` - Your organization/team ID
   - `VERCEL_PROJECT_ID` - Your project ID

3. Also add these for the build:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `NEXTAUTH_SECRET` - Your NextAuth secret

## Alternative: Automatic Project Creation

If you want the workflow to create the project automatically, you can modify the workflow to use Vercel CLI directly:

```yaml
- name: Deploy to Vercel
  run: |
    vercel --token ${{ secrets.VERCEL_TOKEN }} --yes --prod
  env:
    VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
    VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
```

However, this requires the project to exist first, so the manual setup above is recommended.

## Verification

After setup, your workflow should:
1. ✅ Build the Next.js app successfully
2. ✅ Deploy to Vercel production
3. ✅ Show deployment URL in workflow logs

## Troubleshooting

### Error: "Project not found"
- Verify `VERCEL_PROJECT_ID` matches your project settings
- Ensure the project exists in Vercel dashboard

### Error: "Organization not found"
- Verify `VERCEL_ORG_ID` is correct
- Check you're using the right team/organization

### Error: "Invalid token"
- Regenerate `VERCEL_TOKEN` from Vercel dashboard
- Ensure token has proper permissions

### Error: "Deployment failed"
- Check build logs in Vercel dashboard
- Verify environment variables are set correctly
- Ensure database is accessible from Vercel

