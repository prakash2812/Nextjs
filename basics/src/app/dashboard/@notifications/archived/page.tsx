import Card from '@/app/components/Card';
import Link from 'next/link';
import React from 'react';

const ArchivedNotifications = () => {
    return (
        <div>
            <Card>
                Archived Notifications
                <Link href='/dashboard'>Default</Link>
            </Card>
        </div>
    );
};

export default ArchivedNotifications;
