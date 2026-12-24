import React from 'react';

const Segments = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const { slug } = await params;
    console.log('slug params', slug);
    if (slug?.length === 2) {
        return (
            <h1>
                {' '}
                view feature {slug[0]} with content {slug[1]}
            </h1>
        );
    }
    if (slug?.length === 1) {
        return <h1>view feature {slug[0]} details</h1>;
    }
    return (
        <div>
            <h1>Docs details</h1>
        </div>
    );
};

export default Segments;
