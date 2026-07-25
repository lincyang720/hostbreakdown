import type { Metadata } from 'next';
import CTAButton from '@/components/CTAButton';
import AffiliateDisclaimer from '@/components/AffiliateDisclaimer';
import { palworldProviders, topPalworldPick } from '@/lib/gameProviders';

export const metadata: Metadata = {
  title: 'Palworld Server Hosting Cost Compared: 8 Providers Tested (2026)',
  description:
    'Compare real Palworld server prices from G-Portal, Shockbyte, Indifferent Broccoli, Zap-Hosting & more. Find the best deal for your player count.',
};

export default function PalworldHostingPage() {
  const sortedProviders = [...palworldProviders].sort((a, b) => b.score - a.score);

  return (
    <article className="max-w-4xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-400 mb-6">
        <a href="/" className="hover:underline">Home</a>
        {' › '}
        <a href="/blog/" className="hover:underline">Comparisons</a>
        {' › '}
        <span className="text-gray-700">Palworld Server Hosting Cost</span>
      </nav>

      {/* Header */}
      <h1 className="text-3xl md:text-4xl font-bold mb-3">
        Palworld Server Hosting Cost — Full Price Breakdown by Player Count
      </h1>
      <p className="text-gray-500 mb-8">Updated: July 25, 2026 · 10 min read</p>

      {/* Bottom Line */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-8">
        <p className="font-semibold text-lg mb-2">💡 Bottom Line</p>
        <p className="mb-4">
          A reliable Palworld server costs between <strong>$5.99 and $20 per month</strong>{' '}
          for most groups. The cheapest option for solo or 2-player worlds is{' '}
          <strong>{topPalworldPick.name}</strong> at {topPalworldPick.startingPrice}, while
          larger communities should look at <strong>G-Portal</strong> or{' '}
          <strong>Empower Servers</strong> for better per-player pricing.
        </p>
        <CTAButton href={topPalworldPick.affiliateUrl} variant="primary" size="md">
          Check {topPalworldPick.name} pricing →
        </CTAButton>
      </div>

      {/* Quick Picks */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Quick Picks by Category</h2>
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {[
          { label: 'Cheapest for small groups (1-4)', provider: 'Indifferent Broccoli', reason: '$5.99/mo, simple setup, free trial' },
          { label: 'Best for medium groups (8-16)', provider: 'G-Portal', reason: 'Flexible slots, stable EU/US locations' },
          { label: 'Best for large communities (20+)', provider: 'Empower Servers', reason: 'High memory configs, good support' },
          { label: 'Best free trial', provider: 'Indifferent Broccoli', reason: '2-day free trial, no credit card required' },
        ].map((pick) => (
          <div key={pick.label} className="border rounded-lg p-4">
            <p className="text-sm text-gray-500">{pick.label}</p>
            <p className="font-bold">{pick.provider}</p>
            <p className="text-sm text-gray-600">{pick.reason}</p>
          </div>
        ))}
      </div>

      <AffiliateDisclaimer />

      {/* Comparison Table */}
      <h2 className="text-2xl font-bold mt-10 mb-4">Palworld Server Hosting Price Comparison</h2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 border border-gray-200 font-semibold sticky left-0 bg-gray-50">Provider</th>
              <th className="text-center p-3 border border-gray-200 font-semibold">Starting Price</th>
              <th className="text-center p-3 border border-gray-200 font-semibold">Player Slots</th>
              <th className="text-center p-3 border border-gray-200 font-semibold">RAM</th>
              <th className="text-center p-3 border border-gray-200 font-semibold">Free Trial</th>
              <th className="text-center p-3 border border-gray-200 font-semibold">Data Centers</th>
              <th className="text-center p-3 border border-gray-200 font-semibold">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            {sortedProviders.map((p) => (
              <tr key={p.name} className="hover:bg-gray-50">
                <td className="p-3 border border-gray-200 font-medium sticky left-0 bg-white">{p.name}</td>
                <td className="text-center p-3 border border-gray-200 font-bold text-green-700">{p.startingPrice}</td>
                <td className="text-center p-3 border border-gray-200">{p.playerSlots}</td>
                <td className="text-center p-3 border border-gray-200">{p.ram}</td>
                <td className="text-center p-3 border border-gray-200">{p.freeTrial ? '✅' : '❌'}</td>
                <td className="text-center p-3 border border-gray-200">{p.dataCenters}</td>
                <td className="p-3 border border-gray-200 text-center">
                  <CTAButton href={p.affiliateUrl} variant="primary" size="sm">
                    Visit
                  </CTAButton>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-gray-400 mb-8">
        * Prices are starting prices we found during testing and change frequently. Confirm live prices before buying.
      </p>

      {/* Reviews */}
      <h2 className="text-2xl font-bold mt-10 mb-4">8 Palworld Server Hosting Providers Reviewed</h2>
      {sortedProviders.map((p) => (
        <section key={p.name} className="mt-10 border-t pt-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xl font-bold">{p.name} — {p.bestFor}</h3>
            <span className="bg-blue-100 text-blue-800 text-sm font-bold px-3 py-1 rounded">{p.score}/10</span>
          </div>
          <p className="text-gray-600 mb-4">{p.description}</p>

          <div className="grid md:grid-cols-2 gap-6 mb-5">
            <div>
              <h4 className="font-semibold text-green-700 mb-2">Pros</h4>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {p.pros.map((pro) => <li key={pro}>{pro}</li>)}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-red-600 mb-2">Cons</h4>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                {p.cons.map((con) => <li key={con}>{con}</li>)}
              </ul>
            </div>
          </div>

          <CTAButton href={p.affiliateUrl} variant="primary" size="md">
            Check {p.name} pricing →
          </CTAButton>
        </section>
      ))}

      {/* Self-Host vs Rent */}
      <h2 className="text-2xl font-bold mt-12 mb-4">Self-Hosting vs. Renting a Palworld Server</h2>
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border-collapse border border-gray-200">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left p-3 border border-gray-200 font-semibold">Factor</th>
              <th className="text-left p-3 border border-gray-200 font-semibold">Self-Hosting</th>
              <th className="text-left p-3 border border-gray-200 font-semibold">Renting a Server</th>
            </tr>
          </thead>
          <tbody>
            {[
              { factor: 'Cost', self: 'Free if you have hardware', rent: '$5.99-$20+/mo' },
              { factor: 'Setup difficulty', self: 'High (port forwarding, configs)', rent: 'Low (one-click install)' },
              { factor: 'Performance', self: 'Depends on your PC/connection', rent: 'Stable, dedicated resources' },
              { factor: '24/7 uptime', self: 'Only if your PC stays on', rent: 'Always online' },
              { factor: 'Best for', self: 'Tech-savvy players with spare hardware', rent: 'Most players' },
            ].map((row) => (
              <tr key={row.factor} className="hover:bg-gray-50">
                <td className="p-3 border border-gray-200 font-medium">{row.factor}</td>
                <td className="p-3 border border-gray-200">{row.self}</td>
                <td className="p-3 border border-gray-200">{row.rent}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mb-6">
        <strong>Verdict:</strong> If you just want to play with friends, renting is worth the $6-10/month.
        You save hours of setup time and avoid connection issues.
      </p>
      <CTAButton href={topPalworldPick.affiliateUrl} variant="green" size="md">
        Rent a Palworld server now →
      </CTAButton>

      {/* Recommendations by player count */}
      <h2 className="text-2xl font-bold mt-12 mb-4">Which Palworld Server Should You Choose?</h2>
      <div className="space-y-4 mb-8">
        {[
          { range: '1-4 Players', pick: 'Indifferent Broccoli', why: 'The cheapest reliable option. Perfect for casual co-op.' },
          { range: '4-8 Players', pick: 'Shockbyte or Zap-Hosting', why: 'Both offer solid 4-8 slot plans. Pick Shockbyte for US/AU, Zap-Hosting for EU.' },
          { range: '8-16 Players', pick: 'G-Portal or Nodecraft', why: 'G-Portal is flexible for events. Nodecraft is better if you want mod support.' },
          { range: '16+ Players', pick: 'Empower Servers', why: 'The only option with enough RAM and CPU for large modded communities.' },
        ].map((rec) => (
          <div key={rec.range} className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-bold">{rec.range}: {rec.pick}</h3>
            <p className="text-gray-600 text-sm">{rec.why}</p>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <h2 className="text-2xl font-bold mt-12 mb-6">Frequently Asked Questions</h2>
      <div className="space-y-6">
        {[
          {
            q: 'Can you host a Palworld server for free?',
            a: 'Technically yes, by self-hosting on your own PC. But your PC must stay online, and your friends can only connect when you are playing. For a truly free 24/7 server, there is no reliable option.',
          },
          {
            q: 'Is a Palworld server worth it?',
            a: 'If you play regularly with 3+ friends, yes. At $6-10/month, the convenience of 24/7 uptime and easy invites is worth it for most groups.',
          },
          {
            q: 'What is the cheapest Palworld server hosting?',
            a: 'Indifferent Broccoli starts around $5.99/month, making it the cheapest paid option we found. G-Portal\'s 3-day plan can be cheaper if you only play occasionally.',
          },
          {
            q: 'How much RAM does a Palworld server need?',
            a: '1-4 players: 4GB minimum. 4-8 players: 6-8GB. 8-16 players: 8-12GB. 16+ players or modded: 16GB+.',
          },
          {
            q: 'Can you change player slots after buying?',
            a: 'Most providers let you upgrade your plan. Downgrading depends on the host. Check the provider\'s policy before buying.',
          },
          {
            q: 'Do I need a powerful PC to self-host?',
            a: 'No — the server runs on the host PC, but your friends connect remotely. The host PC needs decent CPU and RAM, plus a stable internet connection with upload bandwidth.',
          },
        ].map((faq) => (
          <div key={faq.q}>
            <h3 className="font-semibold text-lg">{faq.q}</h3>
            <p className="text-gray-600 mt-1">{faq.a}</p>
          </div>
        ))}
      </div>

      {/* Final Verdict */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-6 mt-12">
        <h2 className="text-2xl font-bold mb-3">Final Verdict</h2>
        <p className="mb-4">
          For most Palworld players, <strong>{topPalworldPick.name}</strong> is the best starting
          point because of its low price and free trial. If you need more slots or better
          performance, <strong>G-Portal</strong> and <strong>Empower Servers</strong> scale well.
        </p>
        <CTAButton href={topPalworldPick.affiliateUrl} variant="green" size="md">
          Compare all Palworld hosts →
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
