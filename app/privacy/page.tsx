export const metadata = {
  title: 'Privacy Policy',
  description: 'HostBreakdown privacy policy and data practices.',
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>

      <p className="mb-4">
        This Privacy Policy explains how HostBreakdown collects, uses, and
        protects your information when you visit our website.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Information We Collect</h2>
      <p className="mb-4">
        We do not collect personal information directly. However, we use
        third-party analytics services (such as Google Analytics) that may
        collect anonymous data about your visit, including pages viewed, time
        spent, and referral source.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Cookies</h2>
      <p className="mb-4">
        We use cookies to understand how visitors use our site and to improve
        content. You can disable cookies in your browser settings at any time.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Affiliate Links</h2>
      <p className="mb-4">
        Some links on this site are affiliate links. When you click these links,
        a cookie may be placed by the merchant to track that the referral came
        from our site. This is how we earn commissions.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Third-Party Services</h2>
      <p className="mb-4">
        We may link to third-party websites. We are not responsible for the
        privacy practices or content of those sites.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Changes to This Policy</h2>
      <p className="mb-4">
        We may update this Privacy Policy from time to time. Changes will be
        posted on this page with an updated effective date.
      </p>

      <p className="text-sm text-gray-500 mt-8">
        Last updated: July 25, 2026
      </p>
    </div>
  );
}
