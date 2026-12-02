import type { Metadata } from 'next';
import LandingSite from '@/components/landing/LandingSite';
import { APP_CONFIG } from '@/lib/landing/download';
import { organizationLd, websiteLd, jsonLdString } from '@/lib/seo';

export const metadata: Metadata = {
    title: { absolute: 'CitandoAndo: Save Book Quotes | Reading Highlights & Notes' },
    description:
        'Save every book quote and highlight in seconds. Import from your reading app, organize by book cover, export to PDF, and turn quotes into minimalist cards. Free for iPhone, 100% private.',
    alternates: {
        canonical: '/en',
        languages: {
            es: '/',
            en: '/en',
        },
    },
    openGraph: {
        title: 'CitandoAndo: Save Book Quotes | Reading Highlights & Notes',
        description:
            'Your personal library for book quotes, reading highlights, and notes. Organize by book, export to PDF, and design shareable quote cards in one tap.',
        type: 'website',
        locale: 'en_US',
        url: 'https://citandoando.app/en',
    },
};

const jsonLd = [
    {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        name: 'CitandoAndo: Save Book Quotes',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'iOS',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        description:
            'Save book quotes and reading highlights, organize by book cover, export to PDF, and create minimalist quote cards. Private and distraction-free.',
        author: { '@type': 'Person', name: 'Danidev', url: 'https://x.com/Danipena3488' },
        url: `${APP_CONFIG.WEB_URL}/en`,
        downloadUrl: APP_CONFIG.APPLE_URL,
        installUrl: APP_CONFIG.APPLE_URL,
        image: `${APP_CONFIG.WEB_URL}/icon.png`,
        inLanguage: 'en',
        isAccessibleForFree: true,
    },
    organizationLd,
    websiteLd,
];

export default function EnglishHomePage() {
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
            <LandingSite locale="en" />
        </>
    );
}
