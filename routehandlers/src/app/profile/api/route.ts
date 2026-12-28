import { headers, cookies } from 'next/headers';
import { type NextRequest } from 'next/server';

// export async function GET() {
//     return Response.json(comments);
// }

export const GET = async (request: NextRequest) => {
    // const headers = new Headers(request.headers);
    // headers.get('token')

    // const getCookie = request.cookies.get('theme');
    // console.log('getCookie', getCookie);

    const headerList = await headers();
    headerList.get('token');

    const cookieStore = await cookies();
    cookieStore.set('resultsPerPage', '20');
    cookieStore.get('resultsPerPage');

    return new Response('<h1>profile API data</h1>', {
        headers: {
            'Content-Type': 'text/html',
            'Set-Cookie': 'theme=dark',
        },
    });
};
