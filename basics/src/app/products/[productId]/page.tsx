import React from 'react';
import { Metadata } from 'next';

interface Props {
    productId: string;
}

interface ProductProps {
    params: Promise<Props>;
}

// for dynamic metadata give same method name only for dynamic
export const generateMetadata = async ({
    params,
}: ProductProps): Promise<Metadata> => {
    const { productId } = await params;
    return {
        title: `dynamic meta data Product ${productId}`,
        description: 'dynamic meta data',
    };
};

const Page = async ({ params }: ProductProps) => {
    const productId = (await params)?.productId;

    return <div>Product of {productId} details</div>;
};

export default Page;
