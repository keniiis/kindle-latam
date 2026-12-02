import type { Metadata } from 'next';
import LegalLayout, { SUPPORT_EMAIL } from '@/components/LegalLayout';
import { HAS_IAP } from '@/lib/landing/copy';

export const metadata: Metadata = {
    title: 'Help & Support',
    description: 'Frequently asked questions and support contact for CitandoAndo on iPhone and web.',
    alternates: {
        canonical: '/en/support',
        languages: {
            es: '/soporte',
            en: '/en/support',
        },
    },
};

export default function SupportEn() {
    return (
        <LegalLayout title="Help & Support" locale="en">
            <p>
                Something not working or have an idea? Email us at{' '}
                <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We reply as soon as possible, usually within a few days.
            </p>
            <p>To help us troubleshoot faster, let us know what you were doing, what you expected to happen, and your iPhone model and iOS version.</p>

            <h2>Frequently Asked Questions</h2>

            <h3 className="font-extrabold text-[#140d1c]">How do I import my e-reader highlights?</h3>
            <p>
                Connect your Kindle or e-reader to your computer and copy the <strong>My Clippings.txt</strong> file (located inside the &quot;documents&quot; folder).
                Then, in the app, go to Settings → Import from e-reader and select the file. Duplicate quotes are detected automatically and will not be added twice.
            </p>

            <h3 className="font-extrabold text-[#140d1c]">How do I add a quote from another app?</h3>
            <p>
                In your reading app, highlight the passage, tap <strong>Share</strong>, and choose <strong>CitandoAndo</strong>. The new quote screen will open
                with the text already filled in, along with the book title when the source app includes it. You can also paste or type quotes manually.
            </p>

            <h3 className="font-extrabold text-[#140d1c]">Where are my quotes stored?</h3>
            <p>
                Only on your device. There are no accounts and no servers storing your library. Because of this, we recommend creating a backup from
                Settings → Save Backup, especially before switching phones or deleting the app.
            </p>

            <h3 className="font-extrabold text-[#140d1c]">I switched iPhones or reinstalled the app and my library is missing</h3>
            <p>
                If you saved a backup, go to Settings → Restore Backup and select your backup file. Without a backup file, data cannot be recovered since nothing is stored outside your device.
            </p>

            <h3 className="font-extrabold text-[#140d1c]">A book cover is wrong</h3>
            <p>
                Open the book, tap the cover, and choose another one from the list, or try searching with the title in another language. You can also leave a book without a cover.
            </p>

            <h3 className="font-extrabold text-[#140d1c]">I can&apos;t save an image to Photos</h3>
            <p>
                Check that CitandoAndo has permission to save photos: iPhone Settings → CitandoAndo → Photos. In the meantime, you can use the Share button to send the image to another app.
            </p>

            {HAS_IAP && (
                <>
                    <h3 className="font-extrabold text-[#140d1c]">What&apos;s included in Pro?</h3>
                    <p>
                        CitandoAndo is free to use. <strong>Pro</strong> is an optional one-time purchase — no subscription — that unlocks custom colors, backgrounds using your own photo or the book cover, and stickers.
                        You can preview these features before paying: Pro is only requested when saving or sharing an image that uses them. Everything else remains free.
                    </p>

                    <h3 className="font-extrabold text-[#140d1c]">I switched iPhones or reinstalled the app: how do I restore Pro?</h3>
                    <p>
                        Open Settings → <strong>CitandoAndo Pro</strong> and tap <strong>Restore Purchase</strong>. Make sure you are signed in with the same Apple ID used for the purchase. You will not be charged again.
                    </p>

                    <h3 className="font-extrabold text-[#140d1c]">I paid, but Pro didn&apos;t unlock</h3>
                    <p>
                        First try Settings → CitandoAndo Pro → Restore Purchase. If that doesn&apos;t work, email us at{' '}
                        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> and attach the Apple receipt you received by email.
                    </p>

                    <h3 className="font-extrabold text-[#140d1c]">How do I request a refund?</h3>
                    <p>
                        All purchases are processed by Apple, so refunds can be requested directly at{' '}
                        <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>.
                    </p>
                </>
            )}

            <h3 className="font-extrabold text-[#140d1c]">How do I delete all my data?</h3>
            <p>Go to Settings → Delete Entire Library. All local data is also removed when you uninstall the app.</p>

            <p className="text-sm text-slate-500 pt-4">
                CitandoAndo is an independent app and is not affiliated with or endorsed by Amazon. Kindle is a trademark of Amazon.com, Inc.
            </p>
        </LegalLayout>
    );
}
