import Link from 'next/link';
import CTAButton from '@/components/CTAButton';
import AffiliateDisclaimer from '@/components/AffiliateDisclaimer';
import { hostingProviders, topPick } from '@/lib/providers';

export const metadata = {
  title: 'Honest Email & Web Hosting Comparisons for Small Business',
  description:
    'Compare the best email and website hosting bundles for small businesses. Save money with side-by-side pricing, features, and reviews.',
};

export default function HomePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      {/* Hero */}
      <section className="text-center mb-16">
        <p className="text-blue-600 font-semibold mb-3">
          Independent Hosting Comparisons for Small Businesses
        </p>
        <h1 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
          Find the Best Email &amp; Web Hosting Bundle for Your Small Business
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
          We compare email + website hosting bundles side by side, so you can stop
          overpaying for separate services and pick the plan that actually fits your
          team.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/blog/best-email-website-hosting-small-business/"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded font-semibold hover:bg-blue-700 transition-colors"
          >
            Compare Hosting Bundles →
          </Link>
          <Link
            href="/blog/palworld-server-hosting-cost/"
            className="inline-block bg-gray-100 text-gray-900 px-6 py-3 rounded font-semibold hover:bg-gray-200 transition-colors"
          >
            Palworld Server Hosting
          </Link>
        </div>
      </section>

      {/* Top Pick */}
      <section className="bg-green-50 border border-green-200 rounded-xl p-6 md:p-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-green-800 font-semibold mb-2">🏆 Top Pick for Small Business</p>
            <h2 className="text-2xl font-bold mb-2">{topPick.name}</h2>
            <p className="text-gray-700 max-w-xl">{topPick.description}</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-3xl font-bold text-green-700">${topPick.monthlyPrice}/mo</p>
            <p className="text-sm text-gray-500 mb-3">
              {topPick.freeEmailAccounts} free email accounts
            </p>
            <CTAButton href={topPick.affiliateUrl} variant="green" size="md">
              Try {topPick.name} →
            </CTAButton>
          </div>
        </div>
      </section>

      {/* Latest Comparisons */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Latest Comparisons</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Link
            href="/blog/best-email-website-hosting-small-business/"
            className="block border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-bold mb-2">
              Best Email &amp; Website Hosting for Small Business (2026)
            </h3>
            <p className="text-gray-600 text-sm">
              Compare 8 all-in-one bundles. See which saves you the most vs
              buying email and hosting separately.
            </p>
          </Link>
          <Link
            href="/blog/palworld-server-hosting-cost/"
            className="block border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <h3 className="text-xl font-bold mb-2">
              Palworld Server Hosting Cost Compared (2026)
            </h3>
            <p className="text-gray-600 text-sm">
              8 providers tested and compared by player count. Find the cheapest
              reliable Palworld server.
            </p>
          </Link>
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="border-t pt-12">
        <h2 className="text-2xl font-bold mb-6">Why Use HostBreakdown?</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h3 className="font-semibold mb-2">Side-by-Side Pricing</h3>
            <p className="text-sm text-gray-600">
              We show starting price, renewal price, and hidden fees in one
              table.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Email + Hosting Focused</h3>
            <p className="text-sm text-gray-600">
              Most review sites ignore email. We specifically compare bundles
              that include both.
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">Honest Rankings</h3>
            <p className="text-sm text-gray-600">
              Scores are based on price, features, support, and real user
              feedback.
            </p>
          </div>
        </div>
      </section>

      <AffiliateDisclaimer />
    </div>
  );
}
