import AffiliateDisclaimer from '@/components/AffiliateDisclaimer';

export const metadata = {
  title: 'Contact Us',
  description: 'Contact HostBreakdown with questions, suggestions, or partnership inquiries.',
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <p className="mb-6">
        Have a question about a hosting provider? Want to suggest a comparison? We read every
        message and usually reply within 24-48 hours.
      </p>

      <div className="bg-gray-50 p-6 rounded-lg mb-8">
        <p className="font-semibold mb-2">Email</p>
        <p>
          <a
            href="mailto:hello@hostbreakdown.com"
            className="text-blue-600 hover:underline"
          >
            hello@hostbreakdown.com
          </a>
        </p>
      </div>

      <div className="space-y-4 text-sm text-gray-600">
        <p>
          <strong>Partnership inquiries:</strong> If you represent a hosting provider and would
          like us to review your service, please include your company name, target audience, and
          any exclusive offers for our readers.
        </p>
        <p>
          <strong>Corrections:</strong> Hosting prices and features change frequently. If you
          spot outdated information, let us know and we will update the page.
        </p>
      </div>

      <AffiliateDisclaimer />
    </div>
  );
}
