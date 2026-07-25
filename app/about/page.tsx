export const metadata = {
  title: 'About Us',
  description:
    'Learn why HostBreakdown exists and how we compare email and web hosting providers for small businesses.',
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6">About HostBreakdown</h1>

      <p className="mb-4">
        HostBreakdown helps small business owners find the right email and
        website hosting bundle without wasting money on features they do not
        need.
      </p>

      <p className="mb-4">
        Most hosting review sites focus on speed benchmarks and technical
        jargon. We focus on what small business owners actually care about:
      </p>

      <ul className="list-disc pl-5 mb-6 space-y-2">
        <li>How much does it cost today and at renewal?</li>
        <li>How many business email accounts are included?</li>
        <li>Can I build a website without hiring a developer?</li>
        <li>Is support available when something breaks?</li>
      </ul>

      <h2 className="text-2xl font-bold mt-8 mb-4">How We Make Money</h2>
      <p className="mb-4">
        HostBreakdown is reader-supported. When you click a link on our site and
        sign up for a hosting plan, we may earn a commission. This does not
        affect your price or our recommendations. You can read our full{' '}
        <a href="/affiliate-disclosure/" className="text-blue-600 hover:underline">
          affiliate disclosure
        </a>{' '}
        for more details.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4">Contact</h2>
      <p>
        Have a question or suggestion? Reach out through our{' '}
        <a href="/contact/" className="text-blue-600 hover:underline">
          contact page
        </a>
        .
      </p>
    </div>
  );
}
