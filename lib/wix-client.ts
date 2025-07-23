import { createClient, OAuthStrategy } from '@wix/sdk';
import { wixEventsV2 as events } from '@wix/events';
import { products } from '@wix/stores';
import { currentCart } from '@wix/ecom';
import { items } from '@wix/data';
import { members } from '@wix/members';
import { redirects } from '@wix/redirects';
import { posts } from '@wix/blog';

export const getWixClient = (tokens?: any) => {
  // Handle server-side rendering where cookies might not be available
  let refreshToken = {};
  let accessToken = {};

  if (typeof window !== 'undefined') {
    try {
      const Cookies = require('js-cookie');
      refreshToken = JSON.parse(Cookies.get('refreshToken') || '{}');
      accessToken = JSON.parse(Cookies.get('session') || '{}');
    } catch (error) {
      console.warn('Error parsing cookies:', error);
    }
  }

  return createClient({
    modules: {
      events,
      products,
      currentCart,
      items,
      members,
      redirects,
      posts,
    },
    auth: OAuthStrategy({
      clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
      tokens: tokens || {
        refreshToken,
        accessToken,
      },
    }),
  });
};

/**
 * Helper function to safely extract event data from Wix Events
 */
export const extractEventData = (wixEvent: any) => {
  return {
    _id: wixEvent._id || `event-${Date.now()}`,
    title: wixEvent.title || 'Untitled Event',
    description: wixEvent.description ? String(wixEvent.description) : undefined,
    startDate: wixEvent.eventStartDate || wixEvent.schedulingStartDate || new Date().toISOString(),
    endDate: wixEvent.eventEndDate || wixEvent.schedulingEndDate,
    location: {
      name: wixEvent.location?.name || 'Russell Theatre',
      address: wixEvent.location?.address?.city || 'Russell, ON'
    },
    registration: wixEvent.registration,
    rawData: wixEvent // Keep original data for debugging
  };
};

/**
 * Helper function to determine performance type from event title/description
 */
export const getPerformanceType = (event: any) => {
  const title = event.title?.toLowerCase() || '';
  const description = event.description?.toLowerCase() || '';

  if (title.includes('murder') || title.includes('mystery') || description.includes('murder') || description.includes('mystery')) {
    return { type: 'Murder Mystery', icon: '🔍' };
  } else if (title.includes('trivia') || description.includes('trivia')) {
    return { type: 'Trivia Night', icon: '🧠' };
  } else {
    return { type: 'Live Performance', icon: '🎭' };
  }
};
