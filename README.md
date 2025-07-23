# RAPA Headless Website

This is a [Next.js](https://nextjs.org/) project for the Russell Association for the Performing Arts (RAPA), built with Wix Headless APIs.

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   The `.env.local` file has been configured with your Wix Headless site credentials:
   - Site ID: `38578cc4-1524-4105-8a91-afd50e4f3420`
   - OAuth Client ID: `8ae1b82f-9243-48b2-86fc-9ad14291b5da`

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000)** to view your RAPA website.

## Features

- **Event Management**: Display upcoming performances using Wix Events
- **Ticket Sales**: Integrated ticket purchasing system
- **Member Authentication**: User login/logout functionality
- **Content Management**: Easy content updates through Wix CMS
- **Responsive Design**: Mobile-friendly theater website

## Project Structure

```
rapa_ca/
├── lib/
│   └── wix-client.ts       # Wix SDK configuration
├── pages/
│   ├── _app.tsx           # App wrapper
│   ├── _document.tsx      # HTML document
│   ├── index.tsx          # Homepage with events
│   └── auth/
│       └── callback.tsx   # Authentication callback
├── styles/
│   └── globals.css        # Global styles
├── .env.local            # Environment variables
└── middleware.ts         # Session management
```

## Wix Headless Configuration

Your site is configured with:
- **Site ID**: `38578cc4-1524-4105-8a91-afd50e4f3420`
- **OAuth App**: "RAPA Headless App"
- **Client ID**: `8ae1b82f-9243-48b2-86fc-9ad14291b5da`
- **Allowed Redirect URIs**:
  - `http://localhost:3000`
  - `http://localhost:3000/auth/callback`

## Next Steps

1. **Install dependencies**: Run `npm install` to install all required packages
2. **Start development**: Run `npm run dev` to start the development server
3. **Customize content**: Update the homepage content in `pages/index.tsx`
4. **Add events**: Create events in your Wix dashboard to see them on the site
5. **Deploy**: Deploy to Vercel, Netlify, or your preferred hosting platform

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Learn More

- [Wix Headless Documentation](https://dev.wix.com/docs/go-headless)
- [Wix JavaScript SDK](https://dev.wix.com/docs/sdk)
- [Next.js Documentation](https://nextjs.org/docs)
