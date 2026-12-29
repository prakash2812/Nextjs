import { NextRequest, NextResponse } from 'next/server';

export const middleware = async (request: NextRequest) => {
    const response = NextResponse.next();
    const getThemeCookie = request.cookies.get('theme');
    if (!getThemeCookie) {
        response.cookies.set('theme', 'dark');
    }
    // return NextResponse.redirect(new URL('/', request.url));
    if (request.nextUrl.pathname === '/profile') {
        return NextResponse.redirect(new URL('/hello', request.nextUrl));
    }
};

// export const config = {
//     matcher: '/profile',
// };
