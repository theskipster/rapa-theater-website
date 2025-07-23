import { NextRequest, NextResponse } from 'next/server';
import { createClient, OAuthStrategy } from '@wix/sdk';

export async function middleware(request: NextRequest) {
  if (request.cookies.get('session')?.value) {
    return NextResponse.next();
  }

  try {
    const wixClient = createClient({
      auth: OAuthStrategy({
        clientId: process.env.NEXT_PUBLIC_WIX_CLIENT_ID!,
      }),
    });

    const tokens = await wixClient.auth.generateVisitorTokens();

    const response = NextResponse.next();
    response.cookies.set('session', JSON.stringify(tokens.accessToken), {
      maxAge: 60 * 60 * 24 * 30, // 30 days
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
    });

    return response;
  } catch (error) {
    console.error('Middleware error:', error);
    return NextResponse.next();
  }
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
