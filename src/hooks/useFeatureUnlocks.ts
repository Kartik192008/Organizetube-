import { useState, useEffect } from 'react';

const STORAGE_KEY = 'organizer-feature-unlocks';

export type PremiumFeature =
  | 'dark-mode'
  | 'all-themes'
  | 'reports'
  | 'video-details'
  | 'premium';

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
      // Premium unlocks everything
      if (feature === 'premium') {
        next.add('dark-mode');
        next.add('all-themes');
        next.add('reports');
        next.add('video-details');
      }

      // When dark-mode is unlocked, switch theme to dark immediately
      if (feature === 'dark-mode') {
        const root = document.documentElement;
        root.classList.add('theme-dark');
        root.classList.add('dark');
        localStorage.setItem('organizer-theme', 'dark');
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