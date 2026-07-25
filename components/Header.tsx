import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b bg-white">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-gray-900">
          HostBreakdown
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link href="/" className="text-gray-600 hover:text-gray-900">
            Home
          </Link>
          <Link href="/blog/" className="text-gray-600 hover:text-gray-900">
            Comparisons
          </Link>
          <Link href="/about/" className="text-gray-600 hover:text-gray-900">
            About
          </Link>
        </div>
      </nav>
    </header>
  );
}
