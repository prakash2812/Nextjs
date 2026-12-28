'use client';
import { useRouter } from 'next/navigation';
import React, { startTransition } from 'react';

const ErrorBound = ({ error, reset }: { error: Error; reset: () => void }) => {
    const router = useRouter();
    const reload = () => {
        startTransition(() => {
            router.refresh();
            reset();
        });
    };

    return (
        <div>
            Error message {error.message}
            <div onClick={reload}>Try again</div>
        </div>
    );
};

export default ErrorBound;
