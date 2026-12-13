export type FeatureTier = {
  id: string;
  amount: number;
  name: string;
  featureName: string;
  blurb: string;
  cardClassName: string;
  iconClassName: string;
  steamCount: number;
};

export const FEATURE_TIERS: FeatureTier[] = [
  {
    id: 'dark-mode',
    amount: 30,
    name: 'Espresso',
    featureName: 'Dark Mode',
    blurb: 'Unlock dark mode for a better late-night study experience.',
    cardClassName: 'bg-surface text-primary-900',
    iconClassName: 'h-8 w-8',
    steamCount: 1,
  },
  {
    id: 'all-themes',
    amount: 50,
    name: 'Latte',
    featureName: 'All Themes',
    blurb: 'Unlock all custom themes to personalize your workspace.',
    cardClassName: 'bg-accent-100 text-accent-800',
    iconClassName: 'h-10 w-10',
    steamCount: 2,
  },
  {
    id: 'reports',
    amount: 100,
    name: 'Cappuccino',
    featureName: 'Study Reports',
    blurb: 'Get daily, weekly, or yearly PDF reports of your study progress.',
    cardClassName: 'bg-accent-200 text-accent-900',
    iconClassName: 'h-12 w-12',
    steamCount: 2,
  },
  {
    id: 'video-details',
    amount: 150,
    name: 'Mocha',
    featureName: 'Video Details',
    blurb: 'View video comments and descriptions directly on the website.',
    cardClassName: 'bg-accent-500 text-white',
    iconClassName: 'h-14 w-14',
    steamCount: 3,
  },
  {
    id: 'premium',
    amount: 450,
    name: 'Mega Brew',
    featureName: 'Premium Features',
    blurb: 'Unlock all premium features and future updates forever.',
    cardClassName: 'bg-primary-900 text-accent-500',
    iconClassName: 'h-20 w-20',
    steamCount: 3,
  },
];
