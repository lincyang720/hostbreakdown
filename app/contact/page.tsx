export const metadata = {
  title: 'Contact Us',
  description: 'Contact HostBreakdown with questions, suggestions, or partnership inquiries.',
};

export default function ContactPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <p className="mb-6">
        Have a question about a hosting provider? Want to suggest a comparison?
        Fill out the form below or email us directly.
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

      <p className="text-sm text-gray-500">
        We typically respond within 2 business days. For partnership or
        affiliate inquiries, please include details about your company and the
        proposed collaboration.
      </p>
    </div>
  );
}
