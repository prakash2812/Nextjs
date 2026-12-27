import Link from 'next/link';
import React from 'react';

export const Page = () => {
    return (
        <div>
            <Link href='/'>Back to home</Link>

            <p>this is blog page</p>
        </div>
    );
};

export default Page;
