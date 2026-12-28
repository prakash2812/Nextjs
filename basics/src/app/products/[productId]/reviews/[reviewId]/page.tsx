import React from 'react';
import { notFound, useRouter, redirect } from 'next/navigation';
import { throwForMissingRequestStore } from 'next/dist/server/app-render/work-unit-async-storage.external';
interface Props {
    productId: string;
    reviewId: string;
}

interface ReviewProps {
    params: Promise<Props>;
}

const generateRandomNumber = (counter: number): number => {
    return Math.floor(Math.random() * counter);
};

const Page = async ({ params }: ReviewProps) => {
    const { productId, reviewId } = await params;
    // const router = useRouter();
    if (Number(reviewId) >= 1000) {
        return notFound();
        // it clears or replace history of routes instead new one means go to home no need to go previous one as per history
        // this is just simple cause we need client component to use useRouter
        // router.replace('/');

        redirect('/');
    }

    console.log('generateRandomNumber(2)', generateRandomNumber(2));
    if (generateRandomNumber(2) === 0) {
        throw new Error('Error in review 2');
    }
    return (
        <div>
            Review {reviewId} of Product {productId} details
        </div>
    );
};

export default Page;
