import React from 'react';
import { notFound } from 'next/navigation';
interface Props {
    productId: string;
    reviewId: string;
}

interface ReviewProps {
    params: Promise<Props>;
}
const Page = async ({ params }: ReviewProps) => {
    const { productId, reviewId } = await params;

    if (Number(reviewId) >= 1000) {
        return notFound();
    }

    return (
        <div>
            Review {reviewId} of Product {productId} details
        </div>
    );
};

export default Page;
