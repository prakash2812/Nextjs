'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

//  no found doesn't have pros so we use usePathname from next/navigation
const NotFound = () => {
    const pathName = usePathname();
    const splitPath = pathName.split('/');

    console.log('pathName', pathName.split('/'));
    return (
        <div>
            <h1>
                Review {splitPath[4]} not found for product {splitPath[2]}{' '}
            </h1>
        </div>
    );
};

export default NotFound;
