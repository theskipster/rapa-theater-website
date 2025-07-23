# Wix Events Integration - Performance Backend

## Overview

The RAPA website now uses the **Wix Events API** as the backend for all performance data, replacing the previous mock data system with real event management capabilities.

## ✅ What's Been Implemented

### 1. **Wix Events API Integration**

- **Homepage (`pages/index.tsx`)**: Fetches live events from Wix Events
- **Performance Details (`pages/performance/[id].tsx`)**: Gets individual event details
- **Hybrid System**: Graceful fallback to demo data if Wix Events unavailable

### 2. **Helper Functions (`lib/wix-client.ts`)**

```typescript
// Safe data extraction from Wix Events API
extractEventData(wixEvent);

// Auto-categorization based on event content
getPerformanceType(event); // Returns: Live Performance, Murder Mystery, or Trivia Night
```

### 3. **Event Type Detection**

The system automatically categorizes events:

- **🎭 Live Performance** - Default for theatrical productions
- **🔍 Murder Mystery** - Detected by keywords "murder", "mystery"
- **🧠 Trivia Night** - Detected by keyword "trivia"

### 4. **Robust Error Handling**

- Attempts to fetch from Wix Events first
- Falls back to demo events if API fails
- Logs helpful debugging information
- Never breaks the user experience

## 🎭 Event Data Structure

### Wix Events → RAPA Interface

```typescript
interface Event {
  _id?: string; // Wix Event ID
  title?: string; // Event name
  description?: string; // Event description
  scheduling?: {
    config?: {
      startDate?: string; // ISO date string
      endDate?: string; // ISO date string
    };
  };
  location?: {
    name?: string; // Venue name
    address?: string; // Venue address
  };
  registration?: {
    pricing?: {
      price?: {
        value?: number; // Ticket price
        currency?: string; // Currency (e.g., "CAD")
      };
    };
  };
}
```

## 🔧 Technical Implementation

### Data Flow

1. **Page Load** → Query Wix Events API
2. **Data Extraction** → Use `extractEventData()` helper
3. **Type Classification** → Use `getPerformanceType()` helper
4. **Display** → Render events with proper categorization
5. **Fallback** → Show demo events if Wix unavailable

### Key Features

- **Type Safety**: Proper TypeScript interfaces for all data
- **Performance**: Efficient data extraction and caching
- **Reliability**: Never fails due to API issues
- **Debugging**: Comprehensive logging for troubleshooting

## 🚀 Production Setup

### 1. Create Events in Wix

1. Go to your Wix Dashboard → Events
2. Create new events for performances
3. Set proper titles, descriptions, dates, and venues
4. Configure ticket pricing if needed

### 2. Event Categorization

The system will automatically categorize based on title/description:

- Include "murder" or "mystery" for Murder Mystery events
- Include "trivia" for Trivia Night events
- All others default to Live Performance

### 3. Testing the Integration

- Visit homepage to see live events from Wix
- Click event cards to view individual performance details
- Check browser console for debugging information
- Verify fallback to demo data when Wix unavailable

## 📋 Benefits

### For Administrators

- **Centralized Management**: All events managed in Wix Dashboard
- **Real-Time Updates**: Changes in Wix appear immediately on website
- **Rich Event Data**: Full event details, scheduling, and pricing
- **Professional Tools**: Use Wix's built-in event management features

### For Users

- **Current Information**: Always see up-to-date performance data
- **Detailed Events**: Complete event information and scheduling
- **Reliable Experience**: Website works even if Wix has issues
- **Fast Loading**: Efficient data fetching and display

### For Developers

- **Clean Architecture**: Separated data layer from presentation
- **Type Safety**: Full TypeScript support throughout
- **Easy Maintenance**: Helper functions simplify data handling
- **Extensible**: Easy to add new event types or data fields

## 🎯 Next Steps

1. **Create Real Events**: Add actual performances to Wix Events
2. **Test Integration**: Verify data appears correctly on website
3. **Configure Pricing**: Set up ticket pricing in Wix Events
4. **Staff Training**: Show team how to manage events in Wix Dashboard

**The RAPA website now has a professional, scalable backend for all performance data! 🎭✨**
