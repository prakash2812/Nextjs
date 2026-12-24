import React from 'react';

interface Props {
    productId: string;
}

interface ProductProps {
    params: Promise<Props>;
}
const Page = async ({ params }: ProductProps) => {
    const productId = (await params)?.productId;

    return <div>Product of {productId} details</div>;
};

export default Page;
