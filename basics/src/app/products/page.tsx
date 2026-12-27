import Link from 'next/link';
import React from 'react';

const Products = () => {
    return (
        <div>
            <Link href='/'>Back to home</Link>

            <div>Product details</div>
            <p>product 1</p>
            <p>product 2</p>
            <p>product 3</p>
        </div>
    );
};

export default Products;
