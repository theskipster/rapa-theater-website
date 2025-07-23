# Deploy RAPA Website to Wix - Complete Guide

## Step 1: Create a New Wix Site

### 1.1 Create Site in Wix Dashboard

1. **Go to Wix Dashboard:** https://manage.wix.com/
2. **Click "Create New Site"**
3. **Choose "Editor X" or "Wix Studio"** (for developer features)
4. **Select "Blank Template"** or "Start from Scratch"
5. **Name your site:** "RAPA - Russell Association for the Performing Arts"

### 1.2 Enable Developer Features

1. **In your site dashboard, go to:**
   - Settings → Developer Tools
   - OR Settings → Advanced → Developer Tools
2. **Enable "Wix Headless"** or "Developer Mode"
3. **Note down these important IDs:**
   - Site ID (looks like: `12345678-1234-1234-1234-123456789abc`)
   - Meta Site ID (looks like: `abcdef12-3456-7890-abcd-ef1234567890`)

### 1.3 Generate API Key

1. **Go to Settings → API Keys**
2. **Create New API Key**
3. **Select permissions:**
   - ✅ Events (read/write)
   - ✅ Blog (read/write)
   - ✅ Members (read/write)
   - ✅ Data Collections (read/write)
4. **Copy the API Key** (save it securely)

## Step 2: Update Configuration Files

### 2.1 Update wix.config.json

Replace the empty siteId and metaSiteId with your actual IDs:

\`\`\`json
{
"siteId": "YOUR_SITE_ID_HERE",
"metaSiteId": "YOUR_META_SITE_ID_HERE",
"appName": "rapa-website",
"template": "headless",
"version": "1.0.0",
"description": "Russell Association for the Performing Arts - Official Website"
}
\`\`\`

### 2.2 Update Environment Variables

Create or update your `.env.local` file:

\`\`\`env
WIX_CLIENT_ID=YOUR_API_KEY_HERE
NEXT_PUBLIC_WIX_CLIENT_ID=YOUR_API_KEY_HERE
WIX_SITE_ID=YOUR_SITE_ID_HERE
WIX_API_KEY=YOUR_API_KEY_HERE
\`\`\`

## Step 3: Set Up Wix Backend Collections

### 3.1 Enable Wix Apps in Dashboard

1. **Go to your site's App Market**
2. **Install these Wix apps:**
   - ✅ **Wix Events** (for performance management)
   - ✅ **Wix Blog** (for blog functionality)
   - ✅ **Wix Members** (for user accounts)

### 3.2 Configure Events

1. **Go to Events app in dashboard**
2. **Create some sample events** to test the integration
3. **Set event categories** (Theater, Music, etc.)

### 3.3 Configure Blog

1. **Go to Blog app in dashboard**
2. **Create some sample blog posts**
3. **Set up categories** (News, Updates, etc.)

## Step 4: Deploy with Wix CLI

### 4.1 Verify Configuration

\`\`\`bash

# Test the configuration

wix dev
\`\`\`

If this works without errors, your configuration is correct.

### 4.2 Create Preview

\`\`\`bash

# Create a preview deployment

wix preview
\`\`\`

This will create a shareable preview URL to test your site.

### 4.3 Publish to Production

\`\`\`bash

# Deploy to production

wix publish
\`\`\`

This will make your site live on your Wix domain.

## Step 5: Configure Custom Domain (Optional)

### 5.1 In Wix Dashboard

1. **Go to Settings → Domains**
2. **Connect your custom domain** (e.g., rapa.ca)
3. **Follow DNS configuration instructions**

## Alternative: Quick Deployment to Vercel

If Wix deployment is complex, you can quickly deploy to Vercel and still use Wix as the backend:

### Option A: Vercel Deployment (Recommended)

\`\`\`bash

# Already installed Vercel CLI

vercel

# Follow prompts:

# - Project name: rapa-website

# - Framework: Next.js

# - Build command: npm run build

# - Output directory: .next

\`\`\`

### Option B: Manual GitHub + Vercel

1. **Push code to GitHub repository**
2. **Connect GitHub repo to Vercel**
3. **Automatic deployments on push**

## Environment Variables for Any Platform

Regardless of deployment platform, set these environment variables:

\`\`\`env
WIX_CLIENT_ID=your_wix_api_key
NEXT_PUBLIC_WIX_CLIENT_ID=your_wix_api_key
WIX_SITE_ID=your_wix_site_id
WIX_API_KEY=your_wix_api_key
\`\`\`

## Current Status

✅ **Your RAPA website is ready to deploy**
✅ **All code is production-ready**
✅ **Wix CLI is installed and authenticated**
✅ **Next.js application is complete**

## Next Immediate Steps

1. **Create Wix site** through dashboard (5 minutes)
2. **Get Site ID and API Key** from Wix settings
3. **Update the wix.config.json** with real IDs
4. **Run `wix dev`** to test configuration
5. **Run `wix publish`** to deploy

## Support Resources

- **Wix Headless Documentation:** https://dev.wix.com/api/rest/headless
- **Wix CLI Documentation:** https://dev.wix.com/docs/develop-websites/articles/cli
- **API Key Management:** https://manage.wix.com/

Would you like me to help you update the configuration once you have the Site ID and API Key from Wix?
