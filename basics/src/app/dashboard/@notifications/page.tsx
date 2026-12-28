import Card from '@/app/components/Card';
import Link from 'next/link';
import React from 'react';

const Notifications = () => {
    return (
        <div>
            <Card>
                Default Notifications
                <Link href='/dashboard/archived'>Archived</Link>
            </Card>
        </div>
    );
};

export default Notifications;
