export interface Provider {
  name: string;
  slug: string;
  logo: string;
  monthlyPrice: number;
  freeEmailAccounts: number;
  storage: string;
  freeDomain: boolean;
  websiteBuilder: string;
  renewalPrice: number;
  supportChannels: string;
  affiliateUrl: string;
  pros: string[];
  cons: string[];
  score: number;
  description: string;
}

export const hostingProviders: Provider[] = [
  {
    name: 'Hostinger',
    slug: 'hostinger',
    logo: '/images/hostinger.png',
    monthlyPrice: 2.99,
    freeEmailAccounts: 100,
    storage: '100 GB SSD',
    freeDomain: true,
    websiteBuilder: 'Hostinger Website Builder + WordPress',
    renewalPrice: 8.99,
    supportChannels: '24/7 Live Chat',
    affiliateUrl: 'https://hostinger.com?ref=YOUR_ID',
    pros: [
      'Lowest starting price in the market',
      'Free domain + SSL included',
      'Built-in email hosting with custom domain',
      '100 free email accounts',
    ],
    cons: [
      'Renewal price jumps significantly',
      'No phone support',
    ],
    score: 9.2,
    description:
      'Hostinger is the best all-in-one choice for small businesses that want email and web hosting bundled at the lowest entry price.',
  },
  {
    name: 'Bluehost',
    slug: 'bluehost',
    logo: '/images/bluehost.png',
    monthlyPrice: 3.95,
    freeEmailAccounts: 5,
    storage: '50 GB SSD',
    freeDomain: true,
    websiteBuilder: 'WordPress + Bluehost Builder',
    renewalPrice: 10.99,
    supportChannels: '24/7 Phone + Live Chat',
    affiliateUrl: 'https://bluehost.com?ref=YOUR_ID',
    pros: [
      'Official WordPress.org recommended host since 2005',
      'Free domain + SSL for first year',
      'Phone support available',
      'Beginner-friendly dashboard',
    ],
    cons: [
      'Email hosting limited to 5 free accounts',
      'Higher renewal pricing',
    ],
    score: 8.8,
    description:
      'Bluehost is ideal for small businesses using WordPress and wanting phone support included with their hosting plan.',
  },
  {
    name: 'SiteGround',
    slug: 'siteground',
    logo: '/images/siteground.png',
    monthlyPrice: 3.99,
    freeEmailAccounts: 10,
    storage: '10 GB SSD',
    freeDomain: true,
    websiteBuilder: 'WordPress + Weebly',
    renewalPrice: 14.99,
    supportChannels: '24/7 Phone + Live Chat + Tickets',
    affiliateUrl: 'https://siteground.com?ref=YOUR_ID',
    pros: [
      'Excellent customer support',
      'Strong uptime record',
      'Free daily backups',
      'Google Cloud infrastructure',
    ],
    cons: [
      'Higher renewal prices',
      'Lower storage on entry plan',
    ],
    score: 8.5,
    description:
      'SiteGround offers premium support and reliability, best for small businesses that prioritize uptime and service quality.',
  },
  {
    name: 'DreamHost',
    slug: 'dreamhost',
    logo: '/images/dreamhost.png',
    monthlyPrice: 2.59,
    freeEmailAccounts: 25,
    storage: 'Unlimited',
    freeDomain: true,
    websiteBuilder: 'WordPress + DreamHost Builder',
    renewalPrice: 7.99,
    supportChannels: '24/7 Chat + Tickets',
    affiliateUrl: 'https://dreamhost.com?ref=YOUR_ID',
    pros: [
      'Unlimited storage on entry plan',
      '97-day money-back guarantee',
      'Free domain privacy',
      'WordPress.org recommended',
    ],
    cons: [
      'No phone support',
      'No cPanel interface',
    ],
    score: 8.6,
    description:
      'DreamHost is great for small businesses that need unlimited storage and a generous refund policy.',
  },
  {
    name: 'IONOS',
    slug: 'ionos',
    logo: '/images/ionos.png',
    monthlyPrice: 1.0,
    freeEmailAccounts: 500,
    storage: '10 GB',
    freeDomain: true,
    websiteBuilder: 'IONOS Website Builder + WordPress',
    renewalPrice: 6.0,
    supportChannels: '24/7 Phone + Chat',
    affiliateUrl: 'https://ionos.com?ref=YOUR_ID',
    pros: [
      'Cheapest first-year pricing',
      'Up to 500 free email accounts',
      'Free domain for life',
      'Phone support included',
    ],
    cons: [
      'Limited data centers',
      'Basic website builder',
    ],
    score: 8.3,
    description:
      'IONOS is unbeatable on first-year price and email account limits, perfect for budget-conscious startups.',
  },
  {
    name: 'Namecheap',
    slug: 'namecheap',
    logo: '/images/namecheap.png',
    monthlyPrice: 1.98,
    freeEmailAccounts: 30,
    storage: '20 GB SSD',
    freeDomain: false,
    websiteBuilder: 'WordPress + Namecheap Site Maker',
    renewalPrice: 4.48,
    supportChannels: '24/7 Live Chat + Tickets',
    affiliateUrl: 'https://namecheap.com?ref=YOUR_ID',
    pros: [
      'Very low renewal price',
      'Strong domain management',
      'Free privacy protection',
      'Easy WordPress setup',
    ],
    cons: [
      'Domain not included in hosting plan',
      'Data centers mostly in US/EU',
    ],
    score: 8.0,
    description:
      'Namecheap is best if you already own your domain and want cheap, reliable hosting with low renewal rates.',
  },
  {
    name: 'A2 Hosting',
    slug: 'a2-hosting',
    logo: '/images/a2-hosting.png',
    monthlyPrice: 2.99,
    freeEmailAccounts: 25,
    storage: '100 GB SSD',
    freeDomain: true,
    websiteBuilder: 'WordPress + A2 SiteBuilder',
    renewalPrice: 12.99,
    supportChannels: '24/7 Phone + Chat + Tickets',
    affiliateUrl: 'https://a2hosting.com?ref=YOUR_ID',
    pros: [
      'Anytime money-back guarantee',
      'Free site migration',
      'Phone support included',
      'Good server speed for the price',
    ],
    cons: [
      'Higher renewal pricing',
      'Control panel can feel dated',
    ],
    score: 8.2,
    description:
      'A2 Hosting is a solid all-rounder with strong support options and a generous refund policy, good for small businesses wanting flexibility.',
  },
  {
    name: 'GreenGeeks',
    slug: 'greengeeks',
    logo: '/images/greengeeks.png',
    monthlyPrice: 2.95,
    freeEmailAccounts: 50,
    storage: 'Unlimited SSD',
    freeDomain: true,
    websiteBuilder: 'WordPress + GreenGeeks Site Builder',
    renewalPrice: 11.95,
    supportChannels: '24/7 Phone + Chat + Tickets',
    affiliateUrl: 'https://greengeeks.com?ref=YOUR_ID',
    pros: [
      'Eco-friendly hosting (300% renewable energy match)',
      'Unlimited storage on entry plan',
      'Free nightly backups',
      '50 free email accounts',
    ],
    cons: [
      'Setup fee if you choose monthly billing',
      'Renewal prices jump',
    ],
    score: 8.4,
    description:
      'GreenGeeks offers environmentally friendly hosting with unlimited storage and strong support, ideal for eco-conscious small businesses.',
  },
];

export const topPick = hostingProviders[0];
