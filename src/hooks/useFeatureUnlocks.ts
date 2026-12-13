import { useState, useEffect } from 'react';

export type PremiumFeature =
  | 'dark-mode'
  | 'all-themes'
  | 'reports'
  | 'video-details'
  | 'premium';

const STORAGE_KEY = 'organizer-feature-unlocks';

export function useFeatureUnlocks() {
  const [unlockedFeatures, setUnlockedFeatures] = useState<Set<PremiumFeature>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as string[];
        setUnlockedFeatures(new Set(parsed as PremiumFeature[]));
      } catch {
        // Ignore parse errors
      }
    }
  }, []);

  const unlockFeature = (feature: PremiumFeature) => {
    setUnlockedFeatures((prev) => {
      const next = new Set(prev);
      next.add(feature);
      if (feature === 'premium') {
        // Premium unlocks everything
        next.add('dark-mode');
        next.add('all-themes');
        next.add('reports');
        next.add('video-details');
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  };

  const isFeatureUnlocked = (feature: PremiumFeature): boolean => {
    return unlockedFeatures.has(feature) || unlockedFeatures.has('premium');
  };

  return {
    unlockedFeatures,
    isFeatureUnlocked,
    unlockFeature,
  };
}
