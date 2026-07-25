import type { Metadata } from 'next';
import CTAButton from '@/components/CTAButton';
import ComparisonTable from '@/components/ComparisonTable';
import ReviewCard from '@/components/ReviewCard';
import AffiliateDisclaimer from '@/components/AffiliateDisclaimer';
import { hostingProviders, topPick } from '@/lib/providers';

export const metadata: Metadata = {
  title: 'Best Email & Website Hosting for Small Business: Top Bundles Compared (2026)',
  description:
    'Need both email and website hosting? We compared 8 all-in-one bundles. See which saves you the most vs buying email and hosting separately.',
};

export default function HostingBundlePage() {
  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6">
        <a href="/" className="hover:underline">Home</a>
        {' › '}
        <a href="/blog/" className="hover:underline">Comparisons</a>
        {' › '}
        <span className="text-gray-700">Best Email & Website Hosting for Small Business</span>
      </nav>

      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold mb-3">
        Best Email &amp; Website Hosting for Small Business — Save Money with Bundles
      </h1>
      <p className="text-gray-500 mb-8">Updated: July 25, 2026 · 12 min read</p>

      {/* Top Pick */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
        <p className="font-semibold text-lg mb-2">🏆 Our #1 Pick</p>
        <p className="mb-4">
          <strong>{topPick.name}</strong> offers the best value for small businesses —{' '}
          {topPick.freeEmailAccounts} free email accounts + website hosting starting at just{' '}
          <strong>${topPick.monthlyPrice}/mo</strong>.
        </p>
        <CTAButton href={topPick.affiliateUrl} variant="green" size="md">
          Try {topPick.name} →
        </CTAButton>
      </div>

      {/* Why bundle */}
      <h2 className="text-2xl font-bold mt-10 mb-4">
        Why Buy Email + Web Hosting Together?
      </h2>
      <p className="mb-4">
        Most small businesses need three things: a domain, a website, and professional email.
        Buying them separately usually means higher costs, separate logins, and more headaches.
      </p>
      <p className="mb-4">
        An all-in-one bundle typically saves you <strong>30-50%</strong> compared to buying web
        hosting and Google Workspace separately. Plus, you manage everything from one dashboard.
      </p>

      <AffiliateDisclaimer />

      {/* Comparison Table */}
      <h2 className="text-2xl font-bold mt-10 mb-4">
        📊 All-in-One Email &amp; Web Hosting: Full Comparison
      </h2>
      <ComparisonTable />

      <p className="text-sm text-gray-500 italic">
        Prices shown are starting prices for the basic tier. Some links in this comparison are
        affiliate links — we may earn a commission at no additional cost to you.
      </p>

      {/* Reviews */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Detailed Provider Reviews</h2>
      {hostingProviders.map((p) => (
        <ReviewCard key={p.name} {...p} />
      ))}

      {/* Buying Guide */}
      <h2 className="text-2xl font-bold mt-12 mb-4">How to Choose the Right Bundle</h2>
      <div className="space-y-4 mb-8">
        {[
          {
            title: 'Solo entrepreneurs & freelancers',
            pick: 'Hostinger or IONOS',
            why: 'You need 1-5 email accounts and a simple website. Both are cheap and include a free domain.',
          },
          {
            title: 'Small teams (5-10 employees)',
            pick: 'Hostinger or DreamHost',
            why: 'You need more email accounts and room to grow. Hostinger gives you 100 emails; DreamHost offers unlimited storage.',
          },
          {
            title: 'E-commerce starters',
            pick: 'Bluehost or SiteGround',
            why: 'WordPress + WooCommerce works best on these hosts, and both offer solid support when issues arise.',
          },
          {
            title: 'Budget-first buyers',
            pick: 'IONOS',
            why: 'First-year pricing starts at $1/mo with 500 free email accounts — unbeatable for tight budgets.',
          },
        ].map((guide) => (
          <div key={guide.title} className="border-l-4 border-green-500 pl-4 py-2">
            <h3 className="font-bold">{guide.title}: {guide.pick}</h3>
            <p className="text-gray-600 text-sm">{guide.why}</p>
          </div>
        ))}
      </div>

      {/* Email vs Google Workspace */}
      <h2 className="text-2xl font-bold mt-12 mb-4">
        Built-in Email vs. Google Workspace: Which Should You Pick?
      </h2>
      <p className="mb-4">
        Many hosts include free email forwarding and basic webmail. For most small businesses,
        this is enough to start. But if you need Gmail-level features, shared calendars, and
        advanced spam filtering, Google Workspace is better — usually at $6-12/user/mo.
      </p>
      <p className="mb-4">
        Our recommendation: start with the host\'s built-in email. Upgrade to Google Workspace
        or Microsoft 365 only when your team grows past 3-5 people.
      </p>

      {/* FAQ */}
      <h2 className="text-2xl font-bold mt-12 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6">
        {[
          {
            q: 'Can I get email and website hosting from the same provider?',
            a: 'Yes — and it is usually cheaper than buying them separately. Hostinger, Bluehost, and SiteGround all include free email accounts with their web hosting plans.',
          },
          {
            q: 'Which is the cheapest email + web hosting for a small business?',
            a: 'IONOS starts at $1/mo and includes up to 500 free email accounts. Hostinger at $2.99/mo is also excellent value with 100 emails and more modern tools.',
          },
          {
            q: 'Do I need a business email if I am a one-person business?',
            a: 'Yes. A custom domain email (like you@yourcompany.com) looks more professional and builds trust with customers compared to a Gmail address.',
          },
          {
            q: 'What is the catch with cheap hosting renewal prices?',
            a: 'Most hosts advertise introductory pricing for the first term (1-3 years). After that, renewal prices are 2-3x higher. Always check renewal rates before signing up.',
          },
          {
            q: 'Can I move my website and email later?',
            a: 'Yes, but moving email can be tricky. Choose a host you are comfortable staying with for at least 2-3 years, or use Google Workspace from the start for easier portability.',
          },
        ].map((faq) => (
          <div key={faq.q}>
            <h3 className="font-semibold text-lg">{faq.q}</h3>
            <p className="text-gray-600 mt-1">{faq.a}</p>
          </div>
        ))}
      </div>

      {/* Final Verdict */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-12">
        <h2 className="text-2xl font-bold mb-3">Final Verdict</h2>
        <p className="mb-4">
          For most small businesses, <strong>{topPick.name}</strong> hits the sweet spot of price,
          email accounts, and ease of use. If you need phone support, go with{' '}
          <strong>Bluehost</strong>. If budget is your only concern, <strong>IONOS</strong> is hard to
          beat for the first year.
        </p>
        <CTAButton href={topPick.affiliateUrl} variant="primary" size="md">
          Compare all bundles →
        </CTAButton>
      </div>

      <AffiliateDisclaimer />

      <p className="text-sm text-gray-400 mt-8">
        Last updated: July 25, 2026. Prices and features change frequently. We may earn a
        commission if you purchase through links on this page at no extra cost to you.
      </p>
    </article>
  );
}
