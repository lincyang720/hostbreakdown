import CTAButton from './CTAButton';
import { hostingProviders, type Provider } from '@/lib/providers';

export default function ComparisonTable() {
  const sorted = [...hostingProviders].sort((a, b) => b.score - a.score);

  return (
    <div className="overflow-x-auto my-6">
      <table className="w-full text-sm border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-50">
            <th className="text-left p-3 border border-gray-200 font-semibold sticky left-0 bg-gray-50">
              Provider
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              Monthly Price
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              Free Emails
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              Storage
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              Free Domain
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              Renewal
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              Score
            </th>
            <th className="text-center p-3 border border-gray-200 font-semibold">
              &nbsp;
            </th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((p: Provider) => (
            <tr key={p.name} className="hover:bg-gray-50">
              <td className="p-3 border border-gray-200 font-medium sticky left-0 bg-white">
                {p.name}
              </td>
              <td className="text-center p-3 border border-gray-200 font-bold text-green-700">
                ${p.monthlyPrice}/mo
              </td>
              <td className="text-center p-3 border border-gray-200">
                {p.freeEmailAccounts}
              </td>
              <td className="text-center p-3 border border-gray-200">{p.storage}</td>
              <td className="text-center p-3 border border-gray-200">
                {p.freeDomain ? '✅' : '❌'}
              </td>
              <td className="text-center p-3 border border-gray-200 text-red-600">
                ${p.renewalPrice}/mo
              </td>
              <td className="text-center p-3 border border-gray-200 font-bold">
                {p.score}
              </td>
              <td className="p-3 border border-gray-200 text-center">
                <CTAButton href={p.affiliateUrl} variant="primary" size="sm">
                  Visit {p.name}
                </CTAButton>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-xs text-gray-400 mt-3">
        * Prices shown are starting prices for the basic tier. Some links are
        affiliate links — we may earn a commission at no extra cost to you.
      </p>
    </div>
  );
}
