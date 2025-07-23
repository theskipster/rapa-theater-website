# 🎭 RAPA Design Enhancement - Wix Deployment Guide

## 🚀 How to Deploy Enhanced Design to Your Wix Site

Your enhanced RAPA theater website design is ready! You have **two deployment options** for your **"Rapa Theater"** Wix site:

### 🔄 **Option A: GitHub Integration (Recommended)**
Connect your Wix site to this GitHub repository for automated deployments and version control.

### ✋ **Option B: Manual Deployment** 
Copy and paste the enhanced code directly into Wix Studio.

---

## 🔄 Option A: GitHub Integration (Recommended)

### Understanding Wix Deployment Options

**Important**: Wix Studio sites (like your "Rapa Theater" site) currently work differently from Wix CLI Apps. Here are your best options:

### Method 1: Wix Studio Dev Mode + Git Workflow (Recommended)
1. **Enable Dev Mode in Wix Studio**:
   - Open [Wix Studio](https://www.wix.com/studio)
   - Select your **"Rapa Theater"** site
   - Click **"Edit Site"** → **"Dev Mode"**

2. **Set Up Local Git Repository Sync**:
   - Keep this repository (`rapa_ca`) as your source of truth
   - Use Git to track all your design changes
   - Manually sync changes to Wix Studio when ready

3. **Deployment Workflow**:
   ```bash
   # Make changes locally
   git add .
   git commit -m "Enhanced cast member styling"
   git push origin main
   
   # Then manually apply to Wix Studio:
   # 1. Copy CSS from wix-frontend-code/event-details-styles.css
   # 2. Paste into Wix Studio Page CSS
   # 3. Copy JS from wix-frontend-code/event-details-page.js  
   # 4. Paste into Wix Studio Page JavaScript
   ```

### Method 2: GitHub Actions for File Monitoring
Create an automated notification system when files change:

```yaml
# .github/workflows/wix-deploy-reminder.yml
name: Wix Deployment Reminder
on:
  push:
    paths:
      - 'wix-frontend-code/**'
      - 'styles/globals.css'

jobs:
  notify:
    runs-on: ubuntu-latest
    steps:
    - name: Notify of Changes
      run: |
        echo "🎭 RAPA Design Changes Detected!"
        echo "Files changed in wix-frontend-code/"
        echo "Please update your Wix Studio site manually:"
        echo "1. Copy wix-frontend-code/event-details-styles.css to Page CSS"
        echo "2. Copy wix-frontend-code/event-details-page.js to Page JavaScript"
```

### Method 3: Future CLI Integration
Wix is developing better CLI integration. To prepare:

1. **Create a Wix App** (optional, for future use):
   ```bash
   npm create @wix/app@latest
   # Choose "Extend existing application"
   # Select your Rapa Theater site
   ```

2. **This would allow**:
   - `npm run build` to build your app
   - `npm run create-version` to deploy to Wix
   - Full Git integration with Wix platform

**Note**: This method is for Wix Apps, not Wix Studio sites, so it's more complex for your current setup.

### Benefits of GitHub Integration Approach:
- ✅ **Version Control**: Complete history of all changes
- ✅ **Backup**: Your code is safely stored in the cloud
- ✅ **Collaboration**: Multiple people can work on the design
- ✅ **Rollback**: Easy to revert if something breaks
- ✅ **Change Tracking**: See exactly what changed when
- ✅ **Professional Workflow**: Industry-standard development practices

---

## ✋ Option B: Manual Deployment

If GitHub integration isn't available or you prefer manual control:

---

## 📁 Files Ready for Deployment

### ✨ Enhanced CSS Files
- `/workspaces/rapa_ca/wix-frontend-code/event-details-styles.css` - Professional cast member styling
- `/workspaces/rapa_ca/styles/globals.css` - Enhanced color palette and components

### 🎯 JavaScript Files  
- `/workspaces/rapa_ca/wix-frontend-code/event-details-page.js` - Cast display functionality
- `/workspaces/rapa_ca/wix-frontend-code/simplified-event-page.js` - Alternative implementation

---

## 🎨 Step 1: Apply Enhanced Event Details Page

### Open Your Wix Studio Site
1. Go to [Wix Studio](https://www.wix.com/studio)
2. Select **"Rapa Theater"** site
3. Click **"Edit Site"** to enter the Studio Editor

### Update Event Details Page CSS
1. **Navigate to your Event Details page** (the page where cast members are displayed)
2. **Enter Dev Mode**:
   - Click **"Dev Mode"** button (top bar)
   - If not visible, go to **Settings** → **Developer Tools** → **Enable Dev Mode**
3. **Open Custom CSS Panel**:
   - Click on **"Code"** → **"Page CSS"** 
   - Or use the **CSS panel** in the properties panel
4. **Replace existing CSS** with the enhanced version:
   - Copy ALL content from `/workspaces/rapa_ca/wix-frontend-code/event-details-styles.css`
   - Paste into the CSS panel, replacing any existing styles

### Update Event Details Page JavaScript
1. **In the same page, open JavaScript panel**:
   - Click **"Code"** → **"Page JavaScript"**
   - Or open the **"Code" tab** in the page editor
2. **Replace existing JavaScript**:
   - Copy ALL content from `/workspaces/rapa_ca/wix-frontend-code/event-details-page.js`
   - Paste into the JavaScript panel

### Verify Page Elements
Make sure your page has these elements with correct IDs:
- `#eventTitle` - Event title text
- `#eventDescription` - Event description
- `#eventDetails` - Event details (date, venue, etc.)
- `#castContainer` - Container where cast members will display
- `#castSearch` - Search input field for filtering cast

---

## 🌟 Step 2: Apply Global Site Enhancements

### Update Site-Wide Colors
1. **Go to Site Settings**:
   - Click **"Settings"** → **"Design"** → **"Colors"**
2. **Update Color Palette**:
   - **Primary Burgundy**: `#722f37`
   - **Secondary Gold**: `#d4af37` 
   - **Accent Copper**: `#b87333`
   - **Deep Red**: `#8b2635`
   - **Champagne**: `#f7e7ce`
   - **Pearl**: `#faf8f5`

### Apply Global CSS (Optional)
If you want site-wide improvements:
1. **Go to Site Settings** → **"Custom Code"**
2. **Add to Header**:
   - Copy the CSS variables section from `/workspaces/rapa_ca/styles/globals.css` (lines 10-45)
   - Wrap in `<style>` tags:
   ```html
   <style>
   /* Paste CSS variables here */
   </style>
   ```

---

## 🎭 Step 3: Test Your Enhanced Site

### Test Event Details Page
1. **Preview your site** (click Preview button)
2. **Navigate to an event page** that has cast members
3. **Verify enhancements**:
   - ✅ Professional cast member cards with photos
   - ✅ Enhanced color scheme (burgundy/gold/copper)
   - ✅ Smooth hover animations
   - ✅ Cast member search functionality
   - ✅ Expandable bio sections
   - ✅ Mobile-responsive design

### Test Site Navigation
1. **Check enhanced navigation** (if applied globally):
   - ✅ Sticky navigation with backdrop blur
   - ✅ Logo hover effects
   - ✅ Active page indicators
   - ✅ Enhanced call-to-action button

---

## 🎪 Step 4: Customize for Your Content

### Add Cast Members to Productions
1. **Go to Content Manager**:
   - **Settings** → **CMS** → **Content Manager**
2. **Manage Cast Members**:
   - Click **"rapa-cast-members"** collection
   - Add/edit cast member profiles with:
     - Actor name
     - Professional headshot
     - Biography
     - Acting specialties
     - Contact information
3. **Link to Productions**:
   - Go to **"rapa-productions"** collection
   - Edit production entries
   - Add cast members to the **"Cast Members"** field

### Update Event Details Page Content
1. **Make sure your event details page** queries the correct collections:
   - Uses **Events/Events** collection for event data
   - Uses **rapa-productions** collection for production data  
   - Uses **rapa-cast-members** collection for cast data

---

## 🌟 Step 5: Advanced Customizations

### Enhanced Logo Integration
1. **Replace logo placeholder** in navigation:
   - Upload your logo to **Media Manager**
   - Update logo source in navigation component
   - Apply enhanced logo styling from our CSS

### Mobile Optimization
1. **Test on mobile devices**:
   - Use Wix Studio's **responsive editor**
   - Verify cast member cards display properly
   - Check navigation collapse on mobile
   - Test search functionality on touch devices

---

## 🎨 Design Enhancement Summary

### ✨ What You've Gained
- **Professional Color Palette**: RAPA burgundy, gold, and copper branding
- **Enhanced Cast Display**: Professional theater-style actor cards
- **Improved User Experience**: Smooth animations and interactions
- **Mobile Optimization**: Responsive design for all devices
- **Search Functionality**: Find cast members quickly
- **Professional Typography**: Enhanced font hierarchy and spacing

### 🎭 Theater-Specific Features
- **Cast Member Profiles**: Professional headshots and bios
- **Production Information**: Detailed show information
- **Audition Management**: Complete audition workflow
- **Member Integration**: Links to Wix Members system
- **Event Integration**: Connected to Wix Events

---

## � Alternative GitHub Deployment Methods

### Method 1: Wix CLI with GitHub Actions
If direct GitHub integration isn't available, you can use GitHub Actions to deploy:

1. **Install Wix CLI in your repository**:
   ```yaml
   # .github/workflows/deploy-to-wix.yml
   name: Deploy to Wix
   on:
     push:
       branches: [ main ]
   
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
       - uses: actions/checkout@v3
       - name: Setup Node.js
         uses: actions/setup-node@v3
         with:
           node-version: '18'
       - name: Install Wix CLI
         run: npm install -g @wix/cli-create
       - name: Deploy to Wix
         run: |
           # Deploy your enhanced files
           wix deploy wix-frontend-code/
         env:
           WIX_API_KEY: ${{ secrets.WIX_API_KEY }}
   ```

2. **Add Wix API credentials to GitHub Secrets**:
   - Go to your GitHub repo → **Settings** → **Secrets and variables** → **Actions**
   - Add `WIX_API_KEY` with your Wix API key

### Method 2: Git Submodules (Advanced)
Link your Wix site to this repo as a submodule for selective deployments.

### Method 3: Automated File Sync
Use tools like **GitHub Desktop** or **VS Code Git** to sync changes automatically.

---

## 📚 Setting Up Your RAPA GitHub Repository

### Initialize Git Repository (if not already done)
```bash
# In your rapa_ca directory
git init
git add .
git commit -m "Initial RAPA theater website with enhanced design"

# Create GitHub repository and connect
git remote add origin https://github.com/YOUR_USERNAME/rapa_ca.git
git branch -M main
git push -u origin main
```

### Recommended Git Workflow for RAPA
```bash
# Daily workflow for design updates
git pull origin main                    # Get latest changes
# Make your design improvements
git add wix-frontend-code/             # Stage design files
git add styles/                        # Stage global styles
git commit -m "Enhanced cast member card styling"
git push origin main                    # Push to GitHub

# Then manually update Wix Studio with the changes
```

### File Structure for Easy Deployment
Your repository is already well-organized:
```
rapa_ca/
├── wix-frontend-code/          # ← Copy these to Wix Studio
│   ├── event-details-styles.css
│   ├── event-details-page.js
│   └── simplified-event-page.js
├── styles/                     # ← Enhanced global styles
│   └── globals.css
├── components/                 # ← Next.js components (if using)
└── WIX_DESIGN_DEPLOYMENT_GUIDE.md  # ← This guide!
```

---

## 🎯 Recommended Deployment Strategy

### Best Approach for Your RAPA Site

**Use GitHub + Manual Sync** until Wix Studio gets better CLI integration:

1. **Develop in GitHub**: Keep all your code versioned and backed up
2. **Test locally**: Preview changes before deploying  
3. **Manual deployment**: Copy enhanced code to Wix Studio
4. **Document changes**: Use Git commits to track what was deployed

### Quick Deployment Checklist
- [ ] ✅ Push changes to GitHub
- [ ] ✅ Copy CSS to Wix Studio Page CSS panel
- [ ] ✅ Copy JavaScript to Wix Studio Page JavaScript panel  
- [ ] ✅ Test on Wix Studio preview
- [ ] ✅ Publish Wix site
- [ ] ✅ Update this README with deployment notes

This workflow gives you professional development practices while working with Wix Studio's current capabilities! 🎭

---

1. **Make design changes** in this repository
2. **Test locally** (if applicable)
3. **Commit and push** to GitHub
4. **Auto-deployment** updates your Wix site
5. **Test live site** to verify changes
6. **Rollback** via Git if needed

This workflow gives you professional development practices for your theater website! 🎭

---

1. **Apply the CSS and JavaScript** following Steps 1-2 above
2. **Test thoroughly** on desktop and mobile
3. **Add your content** (cast members, productions, events)
4. **Customize colors** if you want to adjust the palette
5. **Publish your site** to make it live

## 📞 Support

If you encounter any issues:
1. **Check console errors** in browser developer tools
2. **Verify element IDs** match the JavaScript expectations
3. **Ensure Dev Mode is enabled** for advanced features
4. **Test collections** are properly connected

Your enhanced RAPA theater website is ready to showcase your productions professionally! 🎭✨

---

**Site ID**: `b47eeb0c-bd1b-4850-80a5-6e88a08d67fd`  
**Collections**: ✅ rapa-cast-members, ✅ rapa-productions, ✅ rapa-auditions  
**Integration**: ✅ Wix Events, ✅ Wix Members, ✅ Enhanced Design System
