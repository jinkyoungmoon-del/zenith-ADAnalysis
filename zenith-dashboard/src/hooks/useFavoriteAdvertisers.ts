import { useState, useCallback, useEffect } from 'react';

const STORAGE_KEY = 'zenith_favoriteAdvertiserIds';

function loadFromStorage(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveToStorage(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

export function useFavoriteAdvertisers() {
  const [favoriteAdvertisers, setFavoriteAdvertisers] = useState<string[]>(() => loadFromStorage());

  useEffect(() => {
    saveToStorage(favoriteAdvertisers);
  }, [favoriteAdvertisers]);

  const toggleFavorite = useCallback((advertiserName: string) => {
    if (!advertiserName?.trim()) return;
    setFavoriteAdvertisers((prev) => {
      const next = prev.includes(advertiserName)
        ? prev.filter((n) => n !== advertiserName)
        : [...prev, advertiserName];
      return next;
    });
  }, []);

  const isFavorite = useCallback(
    (advertiserName: string) => favoriteAdvertisers.includes(advertiserName),
    [favoriteAdvertisers]
  );

  return {
    favoriteAdvertisers,
    toggleFavorite,
    isFavorite,
    favoriteCount: favoriteAdvertisers.length,
  };
}
