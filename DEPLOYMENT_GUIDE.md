# RAPA Website Production Deployment Guide

## Overview

This guide walks you through deploying your RAPA website to production with full Wix integration.

## Prerequisites

- Wix Premium Site (required for API access)
- Vercel or Netlify account for hosting
- Domain name (optional)

## Step 1: Wix Configuration

### 1.1 Install Required Wix Apps

In your Wix Editor:

1. Go to App Market
2. Install these apps:
   - **Wix Members** (for member management)
   - **Wix Stores** (for event ticketing)
   - **Wix Events** (for performance management)

### 1.2 Enable Wix Headless

1. Go to Settings → Advanced → Headless
2. Enable "Allow external sites to connect"
3. Add your production domain to allowed domains

### 1.3 Get API Credentials

1. Go to Settings → Advanced → API Keys
2. Create a new API key
3. Note your Site ID and API Key

### 1.4 Set Up Data Collections

Follow the configuration in `lib/wix-setup.ts`:

1. Go to Content Manager
2. Create "MemberRoles" collection with specified fields
3. Add custom fields to Members collection
4. Set appropriate permissions

## Step 2: Environment Variables

Create production environment variables:

```bash
# Wix Configuration
NEXT_PUBLIC_WIX_CLIENT_ID=your_wix_client_id
WIX_SECRET_KEY=your_wix_secret_key
NEXT_PUBLIC_WIX_SITE_ID=your_wix_site_id

# Production URLs
NEXT_PUBLIC_APP_URL=https://your-domain.com
NEXT_PUBLIC_WIX_CALLBACK_URL=https://your-domain.com/auth/callback
```

## Step 3: Deployment Options

### Option A: Vercel Deployment

1. **Install Vercel CLI:**

   ```bash
   npm i -g vercel
   ```

2. **Deploy:**

   ```bash
   vercel --prod
   ```

3. **Configure Environment Variables:**
   - Go to Vercel Dashboard → Project → Settings → Environment Variables
   - Add all production environment variables

### Option B: Netlify Deployment

1. **Build the project:**

   ```bash
   npm run build
   npm run export
   ```

2. **Deploy to Netlify:**

   - Drag the `out` folder to Netlify
   - Or connect your Git repository

3. **Configure Environment Variables:**
   - Go to Netlify Dashboard → Site → Environment Variables
   - Add all production environment variables

## Step 4: Domain Configuration

### 4.1 Custom Domain Setup

1. Point your domain to your hosting provider
2. Update Wix Headless settings with your domain
3. Update environment variables with your domain

### 4.2 SSL Certificate

Both Vercel and Netlify provide automatic SSL certificates.

## Step 5: Testing Production Setup

### 5.1 Test Member Authentication

1. Create test members in Wix
2. Try logging in through your production site
3. Verify profile updates work

### 5.2 Test Role Management

1. Assign roles through Wix Content Manager
2. Verify roles display correctly on your site
3. Test role-based permissions

### 5.3 Test Performance Integration

1. Create test performances in Wix Events
2. Assign cast and crew through MemberRoles collection
3. Verify everything displays correctly

## Step 6: Monitoring and Maintenance

### 6.1 Error Monitoring

Consider adding error monitoring:

- Sentry for error tracking
- Vercel Analytics for performance monitoring
- Wix Analytics for user behavior

### 6.2 Regular Backups

- Export your Wix data collections regularly
- Keep backups of your environment variables
- Document any custom configurations

## Step 7: User Training

### 7.1 Admin Training

Provide training for administrators on:

- Managing members through Wix
- Assigning roles for performances
- Creating and managing events
- Content updates

### 7.2 Member Training

Provide instructions for members on:

- How to log in and update profiles
- How to upload profile pictures
- How to update their bio information

## Troubleshooting

### Common Issues

1. **Authentication not working:**

   - Check Wix API credentials
   - Verify callback URLs match
   - Ensure Members app is installed

2. **Data not loading:**

   - Check data collection permissions
   - Verify API key has proper scope
   - Check network requests in browser console

3. **Styling issues:**
   - Clear browser cache
   - Check CSS compilation
   - Verify responsive design on different devices

### Support Resources

- Wix Developer Documentation: https://dev.wix.com/
- Next.js Documentation: https://nextjs.org/docs
- This project's documentation in `lib/wix-setup.ts`

## Success Checklist

- [ ] Wix apps installed and configured
- [ ] Data collections created with proper fields
- [ ] Environment variables set correctly
- [ ] Site deployed to production
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate active
- [ ] Member authentication tested
- [ ] Role management tested
- [ ] Performance integration tested
- [ ] Admin training completed
- [ ] Member training completed

Your RAPA website is now ready for production use! 🎭
