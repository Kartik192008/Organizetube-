import { useState, useEffect } from 'react';
import { Sparkles, Zap, CheckCircle2 } from 'lucide-react';
import { FEATURE_TIERS, type FeatureTier } from '@/lib/featureTiers';
import { useFeatureUnlocks, type PremiumFeature } from '@/hooks/useFeatureUnlocks';

export default function DonationSection() {
  const { unlockFeature, isFeatureUnlocked } = useFeatureUnlocks();
  const [justUnlocked, setJustUnlocked] = useState<string | null>(null);

  const handleUnlock = (tier: FeatureTier) => {
    unlockFeature(tier.id as PremiumFeature);
    // Reload to apply changes if needed (e.g. state sync)
    window.location.reload();
  };

  return (
    <section className="flex flex-col gap-8 border-t-2 border-primary-900 py-12">
      <div className="flex flex-col gap-3">
        <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-accent-600">
          <Sparkles className="h-4 w-4 fill-current" />
          Unlock Premium Features
        </span>
        <h2 className="text-4xl text-primary-900 sm:text-5xl">Upgrade your study</h2>
        <p className="max-w-xl text-base leading-relaxed text-primary-600">
          Pick a feature to unlock. Since payments aren't connected yet, you can test them all for free!
        </p>
      </div>

      <div className="grid grid-cols-2 items-end gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {FEATURE_TIERS.map((tier) => {
          const isUnlocked = isFeatureUnlocked(tier.id as PremiumFeature);
          const isJustNow = justUnlocked === tier.id;

          return (
            <button
              key={tier.id}
              type="button"
              onClick={() => handleUnlock(tier)}
              disabled={isUnlocked && !isJustNow}
              className={`group relative flex flex-col items-center gap-3 border-2 border-primary-900 p-5 text-center transition-all duration-200 focus:outline-none focus-visible:ring-4 focus-visible:ring-accent-200 ${tier.cardClassName} ${
                isUnlocked ? 'border-accent-500 opacity-90' : 'hover:-translate-y-1 hover:shadow-[6px_6px_0_0_#FF5A1F]'
              }`}
            >
              <span className="relative flex h-24 items-end justify-center">
                {isUnlocked ? (
                  <CheckCircle2 className="h-16 w-16 text-accent-500 animate-in zoom-in duration-300" />
                ) : (
                  <Zap
                    className={`${tier.iconClassName} transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110`}
                    strokeWidth={1.75}
                  />
                )}
              </span>
              <span className="font-display text-4xl leading-none">
                <span className="text-lg align-top">₹</span>
                {tier.amount}
              </span>
              <span className="text-sm font-semibold uppercase tracking-wide">{tier.featureName}</span>
              <span className="text-xs leading-snug opacity-80">{tier.blurb}</span>

              {isUnlocked && (
                <div className="mt-2 bg-accent-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-white">
                  Unlocked
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
