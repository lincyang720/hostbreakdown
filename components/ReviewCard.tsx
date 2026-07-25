import CTAButton from './CTAButton';

interface ReviewCardProps {
  name: string;
  description: string;
  monthlyPrice: number;
  renewalPrice: number;
  freeEmailAccounts: number;
  storage: string;
  supportChannels: string;
  pros: string[];
  cons: string[];
  affiliateUrl: string;
  score: number;
}

export default function ReviewCard({
  name,
  description,
  monthlyPrice,
  renewalPrice,
  freeEmailAccounts,
  storage,
  supportChannels,
  pros,
  cons,
  affiliateUrl,
  score,
}: ReviewCardProps) {
  return (
    <section className="mt-10 border-t pt-8 scroll-mt-20" id={name.toLowerCase().replace(/\s+/g, '-')}>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-2xl font-bold">{name} Review</h2>
        <span className="bg-blue-100 text-blue-800 text-sm font-bold px-3 py-1 rounded">
          {score}/10
        </span>
      </div>

      <p className="text-gray-600 mb-4">{description}</p>

      <div className="grid md:grid-cols-3 gap-4 mb-5 text-sm">
        <div className="bg-gray-50 p-3 rounded">
          <span className="block text-gray-500">Starting Price</span>
          <span className="font-bold text-green-700">${monthlyPrice}/mo</span>
        </div>
        <div className="bg-gray-50 p-3 rounded">
          <span className="block text-gray-500">Renewal Price</span>
          <span className="font-bold text-red-600">${renewalPrice}/mo</span>
        </div>
        <div className="bg-gray-50 p-3 rounded">
          <span className="block text-gray-500">Free Email Accounts</span>
          <span className="font-bold">{freeEmailAccounts}</span>
        </div>
        <div className="bg-gray-50 p-3 rounded">
          <span className="block text-gray-500">Storage</span>
          <span className="font-bold">{storage}</span>
        </div>
        <div className="bg-gray-50 p-3 rounded md:col-span-2">
          <span className="block text-gray-500">Support</span>
          <span className="font-bold">{supportChannels}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-5">
        <div>
          <h3 className="font-semibold text-green-700 mb-2">Pros</h3>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            {pros.map((pro) => (
              <li key={pro}>{pro}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-red-600 mb-2">Cons</h3>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
            {cons.map((con) => (
              <li key={con}>{con}</li>
            ))}
          </ul>
        </div>
      </div>

      <CTAButton href={affiliateUrl} variant="primary" size="md">
        Visit {name} (from ${monthlyPrice}/mo) →
      </CTAButton>
    </section>
  );
}
