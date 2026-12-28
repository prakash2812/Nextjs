import { headers } from 'next/headers';
import { type NextRequest } from 'next/server';

// export async function GET() {
//     return Response.json(comments);
// }

export const GET = async (_request: NextRequest) => {
    // const headers = new Headers(request.headers);
    // headers.get('token')

    const headerList = await headers();
    headerList.get('token');

    return new Response('<h1>profile API data</h1>', {
        headers: {
            'Content-Type': 'text/html',
        },
    });
};
