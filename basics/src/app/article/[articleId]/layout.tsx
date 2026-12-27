import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { green } from 'next/dist/lib/picocolors';
import { use } from 'react';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Register',
    description: 'Register here',
};

export default function ArticleLayout({
    children,
    params,
    searchParams,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ articleId: string }>;
    searchParams: Promise<{ lang?: 'en' | 'es' }>;
}>) {
    const { articleId } = use(params);
    console.log('articleId from layout', articleId);
    // searchParams we cant do in Layout only page.tsx/page.jsx files
    // const { lang } = use(searchParams);
    // console.log('langId', lang); // getting cant read properties of undefined (@typeof)
    return (
        <html lang='en'>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                {children}
                <p>Article Layout</p>
            </body>
        </html>
    );
}
