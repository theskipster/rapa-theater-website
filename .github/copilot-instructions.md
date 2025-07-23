# Copilot Instructions for RAPA Headless Website

## 🎭 Project Overview

This is a Next.js 14 headless website for Russell Association for the Performing Arts (RAPA) that uses Wix as a backend CMS. The architecture separates frontend (Next.js) from backend (Wix services) for maximum flexibility.

## 🏗️ Architecture Essentials

### Wix Headless Integration Pattern

- **Single client instance**: Use `getWixClient()` from `lib/wix-client.ts` - never create clients directly
- **Authentication flow**: Middleware (`middleware.ts`) automatically generates visitor tokens, stored in httpOnly cookies
- **Data fetching**: All Wix API calls happen client-side in `useEffect` hooks, never in `getServerSideProps`
- **Environment**: Site ID `589519ec-0677-4fe1-a83b-121573bb7866` with OAuth client configured

### Critical Build Configuration

- **Static generation disabled**: All pages use `getServerSideProps` to prevent prerendering issues with Wix SDK
- **Build gotcha**: Wix rich content components (like `@wix/ricos`) cause "Html import" errors during static generation
- **Workaround pattern**: Always use `getServerSideProps() { return { props: {} } }` for pages using Wix APIs

### Data Flow Architecture

```
Browser → Next.js Page → getWixClient() → Wix APIs → Component State
                     ↑
            Middleware (session management)
```

## 🔧 Development Workflows

### Starting Development

```bash
npm install
npm run dev  # Never fails - all pages are SSR
```

### Build & Deploy (Known Issues)

```bash
npm run build  # May fail due to @wix/ricos Html import conflicts
```

**Fix**: Remove `@wix/ricos` package or use `exportPathMap` in `next.config.js` to skip problematic pages.

### Deployment Strategy

- **Recommended**: Vercel (handles SSR properly)
- **Alternative**: Netlify with `npm run build && npm run start`
- **Never**: Static export (`next export`) - incompatible with Wix SDK

## 📋 Code Patterns & Conventions

### Wix Data Fetching Pattern

```tsx
// ✅ Correct pattern used throughout codebase
const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const fetchData = async () => {
    try {
      const wixClient = getWixClient();
      const response = await wixClient.events.queryEvents().find();
      const converted = response.items.map((item) => extractEventData(item));
      setData(converted);
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };
  fetchData();
}, []);
```

### Page Structure Template

```tsx
// ✅ Standard pattern in pages/index.tsx, pages/about.tsx, etc.
export default function PageName() {
  // Component logic here
}

// 🚨 REQUIRED: Prevents static generation issues
export const getServerSideProps = async () => {
  return { props: {} };
};
```

### Wix Client Helper Usage

- **Event data**: Use `extractEventData(wixEvent)` from `lib/wix-client.ts`
- **Performance types**: Use `getPerformanceType(event)` for RAPA-specific categorization
- **Client access**: Always import `{ getWixClient }` - handles SSR and cookie management

## 🔗 Integration Points

### Authentication Flow

1. `middleware.ts` intercepts all requests
2. Checks for session cookie, generates visitor tokens if missing
3. Pages use `getWixClient()` which reads tokens from cookies
4. Login page (`pages/auth/login.tsx`) handles OAuth redirects to `/auth/callback`

### Content Management

- **Events**: Wix Events API → displayed on homepage and performance pages
- **Blog**: Wix Blog API → rich content rendering (currently problematic with `@wix/ricos`)
- **Members**: Wix Members API → user profiles and authentication
- **Media**: Wix Media API → image handling with Next.js Image optimization

### Styling Convention

- Global styles in `styles/globals.css`
- Component-specific styles using CSS modules pattern
- Responsive design with mobile-first approach
- RAPA branding colors and theater-specific UI patterns

## 🐛 Known Issues & Workarounds

### Build Failures

**Problem**: `@wix/ricos` component causes "Html should not be imported outside pages/\_document" error
**Solution**: Comment out rich content components or use dynamic imports with `ssr: false`

### Environment Variables

Required in `.env.local`:

```
NEXT_PUBLIC_WIX_CLIENT_ID=8ae1b82f-9243-48b2-86fc-9ad14291b5da
```

### Cookie Management

- Session tokens stored as httpOnly cookies by middleware
- Client-side cookie parsing in `getWixClient()` with try/catch for SSR safety
- 30-day expiration for visitor tokens

## 📁 Key Files Reference

- `lib/wix-client.ts` → Wix SDK configuration and data helpers
- `middleware.ts` → Automatic session management
- `pages/_app.tsx` → Global app wrapper (minimal)
- `next.config.js` → Build configuration with Wix-specific settings
- `wix.config.json` → Wix project metadata and dependencies
