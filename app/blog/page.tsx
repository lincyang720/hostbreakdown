import Link from 'next/link';

export const metadata = {
  title: 'Hosting Comparisons & Reviews',
  description:
    'Browse our latest hosting comparisons, reviews, and buying guides for small businesses and gamers.',
};

const posts = [
  {
    slug: 'best-email-website-hosting-small-business',
    title: 'Best Email & Website Hosting for Small Business (2026)',
    excerpt:
      'Compare 8 all-in-one bundles. See which saves you the most vs buying email and hosting separately.',
    date: 'July 25, 2026',
  },
  {
    slug: 'palworld-server-hosting-cost',
    title: 'Palworld Server Hosting Cost Compared: 8 Providers Tested (2026)',
    excerpt:
      '8 providers tested and compared by player count. Find the cheapest reliable Palworld server.',
    date: 'July 25, 2026',
  },
];

export default function BlogIndexPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Comparisons &amp; Reviews</h1>

      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.slug}
            className="border rounded-lg p-6 hover:shadow-md transition-shadow"
          >
            <p className="text-sm text-gray-500 mb-2">{post.date}</p>
            <h2 className="text-xl font-bold mb-2">
              <Link
                href={`/blog/${post.slug}/`}
                className="hover:text-blue-600 transition-colors"
              >
                {post.title}
              </Link>
            </h2>
            <p className="text-gray-600 mb-4">{post.excerpt}</p>
            <Link
              href={`/blog/${post.slug}/`}
              className="text-blue-600 font-semibold hover:underline"
            >
              Read comparison →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
