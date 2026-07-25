import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50 mt-16">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 text-sm text-gray-700">
          <p className="font-semibold mb-1">Affiliate Disclosure</p>
          <p>
            Some links on this site are affiliate links. If you click through and make a purchase,
            we may earn a commission at no additional cost to you. We only recommend products
            we have independently researched and believe deliver value.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 md:gap-6 text-sm text-gray-500">
          <Link href="/about/" className="hover:text-gray-900">
            About
          </Link>
          <Link href="/privacy/" className="hover:text-gray-900">
            Privacy Policy
          </Link>
          <Link href="/contact/" className="hover:text-gray-900">
            Contact
          </Link>
          <Link href="/affiliate-disclosure/" className="hover:text-gray-900">
            Affiliate Disclosure
          </Link>
          <span>© {new Date().getFullYear()} HostBreakdown. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
