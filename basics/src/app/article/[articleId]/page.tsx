'use client';
import Link from 'next/link';
import React, { use } from 'react';

type SupportLang = 'en' | 'fr' | 'es';
const NewsArticle = ({
    params,
    searchParams,
}: {
    params: Promise<{ articleId: string }>;
    searchParams: Promise<{ lang?: SupportLang }>;
}) => {
    const { articleId } = use(params);
    const { lang = 'en' } = use(searchParams);

    return (
        <div>
            <h1>News article Id {articleId}</h1>
            <p>Reading in lang {lang}</p>

            <Link href={`/article/${articleId}?lang=en`}>english</Link>
            <Link href={`/article/${articleId}?lang=fr`}>french</Link>
        </div>
    );
};

export default NewsArticle;
