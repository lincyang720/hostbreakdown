export const metadata = {
  title: 'Affiliate Disclosure',
  description:
    'HostBreakdown affiliate disclosure. Learn how we earn commissions and how it affects our recommendations.',
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Affiliate Disclosure</h1>

      <p className="mb-4">
        HostBreakdown is a participant in various affiliate advertising
        programs. This means that when you click on certain links on our
        website and make a purchase or sign up for a service, we may earn a
        commission at no additional cost to you.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">How Affiliate Links Work</h2>
      <p className="mb-4">
        Affiliate links contain a tracking code that tells the merchant we sent
        you. If you buy something after clicking one of these links, the merchant
        pays us a small referral fee. This does not increase the price you pay.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Our Editorial Independence</h2>
      <p className="mb-4">
        Our reviews and rankings are based on our own research, pricing data,
        feature analysis, and user feedback. Affiliate relationships do not
        influence which providers we recommend or how we score them.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">FTC Compliance</h2>
      <p className="mb-4">
        This disclosure is made in accordance with the Federal Trade Commission
        (FTC) guidelines concerning the use of endorsements and testimonials in
        advertising.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Questions?</h2>
      <p>
        If you have any questions about our affiliate relationships, please{' '}
        <a href="/contact/" className="text-blue-600 hover:underline">
          contact us
        </a>
        .
      </p>

      <p className="text-sm text-gray-500 mt-8">
        Last updated: July 25, 2026
      </p>
    </div>
  );
}
