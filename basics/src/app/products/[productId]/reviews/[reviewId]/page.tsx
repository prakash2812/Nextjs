import React from 'react';

interface Props {
    productId: string;
    reviewId: string;
}

interface ReviewProps {
    params: Promise<Props>;
}
const Page = async ({ params }: ReviewProps) => {
    const { productId, reviewId } = await params;

    return (
        <div>
            Review {reviewId} of Product {productId} details
        </div>
    );
};

export default Page;
