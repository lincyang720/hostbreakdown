export interface GameProvider {
  name: string;
  slug: string;
  logo: string;
  startingPrice: string;
  monthlyPrice: number;
  playerSlots: string;
  ram: string;
  freeTrial: boolean;
  dataCenters: string;
  affiliateUrl: string;
  pros: string[];
  cons: string[];
  score: number;
  description: string;
  bestFor: string;
}

export const palworldProviders: GameProvider[] = [
  {
    name: 'Indifferent Broccoli',
    slug: 'indifferent-broccoli',
    logo: '/images/indifferent-broccoli.png',
    startingPrice: '~$5.99/mo',
    monthlyPrice: 5.99,
    playerSlots: '4-8',
    ram: '4GB',
    freeTrial: true,
    dataCenters: 'US, EU',
    affiliateUrl: 'https://indifferentbroccoli.com?ref=YOUR_ID',
    pros: [
      'Cheapest monthly option',
      'Clean control panel',
      '2-day free trial',
      'Good for beginners',
    ],
    cons: [
      'Limited high-slot plans',
      'Not ideal for 16+ players',
    ],
    score: 9.0,
    description:
      'Indifferent Broccoli is the cheapest entry point for small Palworld groups, with a clean panel and a free trial.',
    bestFor: '1-4 players, beginners',
  },
  {
    name: 'G-Portal',
    slug: 'g-portal',
    logo: '/images/g-portal.png',
    startingPrice: '~$5.00/3 days',
    monthlyPrice: 16.67,
    playerSlots: '4-32+',
    ram: '4-16GB',
    freeTrial: false,
    dataCenters: 'US, EU, Asia',
    affiliateUrl: 'https://g-portal.com?ref=YOUR_ID',
    pros: [
      'Flexible rental periods',
      'Global data center coverage',
      'Reliable uptime',
      'Established game host',
    ],
    cons: [
      'More expensive if running 24/7',
      'No free trial',
    ],
    score: 8.7,
    description:
      'G-Portal offers flexible short-term rentals and global coverage, ideal for event-based Palworld sessions.',
    bestFor: 'Flexible or short-term hosting',
  },
  {
    name: 'Shockbyte',
    slug: 'shockbyte',
    logo: '/images/shockbyte.png',
    startingPrice: '~$9.99/mo',
    monthlyPrice: 9.99,
    playerSlots: '4-32+',
    ram: '4-16GB',
    freeTrial: false,
    dataCenters: 'US, EU, AU',
    affiliateUrl: 'https://shockbyte.com?ref=YOUR_ID',
    pros: [
      'Good reputation in game hosting',
      'Instant server activation',
      'Multiple global locations',
      'Budget-friendly plans',
    ],
    cons: [
      'Support can be slow during peak times',
      'Renewal prices may jump',
    ],
    score: 8.5,
    description:
      'Shockbyte is a reliable budget host with instant setup and wide global coverage for small to medium groups.',
    bestFor: '4-8 players on a budget',
  },
  {
    name: 'Zap-Hosting',
    slug: 'zap-hosting',
    logo: '/images/zap-hosting.png',
    startingPrice: '~$8.14/mo',
    monthlyPrice: 8.14,
    playerSlots: '4-32+',
    ram: '4GB+',
    freeTrial: false,
    dataCenters: 'EU, US',
    affiliateUrl: 'https://zap-hosting.com?ref=YOUR_ID',
    pros: [
      'Strong EU data centers',
      'Affordable entry plans',
      'Easy mod support',
      'Good for European players',
    ],
    cons: [
      'Weaker presence in Asia',
      'Control panel is dated',
    ],
    score: 8.2,
    description:
      'Zap-Hosting is a solid European option with competitive pricing and decent mod support.',
    bestFor: 'EU-based players',
  },
  {
    name: 'Nodecraft',
    slug: 'nodecraft',
    logo: '/images/nodecraft.png',
    startingPrice: '~$9.98/mo',
    monthlyPrice: 9.98,
    playerSlots: '4-32+',
    ram: '4GB+',
    freeTrial: false,
    dataCenters: 'US, EU, Asia',
    affiliateUrl: 'https://nodecraft.com?ref=YOUR_ID',
    pros: [
      'Great mod support',
      'Easy game switching',
      'Clean mobile app',
      'Cloud-based setup',
    ],
    cons: [
      'Slightly pricier than Shockbyte',
      'Not the cheapest for pure Palworld',
    ],
    score: 8.4,
    description:
      'Nodecraft is best for players who plan to mod Palworld or switch between multiple games.',
    bestFor: 'Mod-heavy setups',
  },
  {
    name: 'Empower Servers',
    slug: 'empower-servers',
    logo: '/images/empower-servers.png',
    startingPrice: '~$12.00/mo',
    monthlyPrice: 12.0,
    playerSlots: '8-64+',
    ram: '6GB+',
    freeTrial: false,
    dataCenters: 'US, EU',
    affiliateUrl: 'https://empowerservers.com?ref=YOUR_ID',
    pros: [
      'High memory configs',
      'Good customer support',
      'DDoS protection included',
      'Built for large communities',
    ],
    cons: [
      'More expensive entry point',
      'Overkill for small groups',
    ],
    score: 8.6,
    description:
      'Empower Servers focuses on performance with high RAM configs, making it ideal for large modded communities.',
    bestFor: '16+ player communities',
  },
  {
    name: 'WinterNode',
    slug: 'winternode',
    logo: '/images/winternode.png',
    startingPrice: '~$8.00/mo',
    monthlyPrice: 8.0,
    playerSlots: '4-16',
    ram: '4GB+',
    freeTrial: false,
    dataCenters: 'US',
    affiliateUrl: 'https://winternode.com?ref=YOUR_ID',
    pros: [
      'Affordable US hosting',
      'Fast setup',
      'Decent support',
      'Transparent pricing',
    ],
    cons: [
      'Fewer global locations',
      'Newer brand with less track record',
    ],
    score: 7.9,
    description:
      'WinterNode is a simple, affordable US-focused option for small Palworld groups.',
    bestFor: 'US-based small groups',
  },
  {
    name: 'MamboServer',
    slug: 'mamboserver',
    logo: '/images/mamboserver.png',
    startingPrice: '~$9.99/mo',
    monthlyPrice: 9.99,
    playerSlots: '4-32',
    ram: '4GB+',
    freeTrial: false,
    dataCenters: 'US, EU',
    affiliateUrl: 'https://mamboserver.com?ref=YOUR_ID',
    pros: [
      'Helpful plan selector',
      'Transparent pricing',
      'Good for beginners',
      'Interactive recommendation',
    ],
    cons: [
      'Mid-range pricing',
      'Not the cheapest option',
    ],
    score: 8.1,
    description:
      'MamboServer offers an interactive selector that helps beginners pick the right Palworld plan quickly.',
    bestFor: 'Beginners who want guidance',
  },
];

export const topPalworldPick = palworldProviders[0];
