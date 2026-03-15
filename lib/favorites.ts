const FAV_KEY = "esg-favorites";

export function getFavorites(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(FAV_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function setFavorites(ids: string[]): void {
  localStorage.setItem(FAV_KEY, JSON.stringify(ids));
}

export function addFavorite(productId: string): void {
  const ids = getFavorites();
  if (!ids.includes(productId)) {
    setFavorites([...ids, productId]);
  }
}

export function removeFavorite(productId: string): void {
  setFavorites(getFavorites().filter((id) => id !== productId));
}

export function isFavorite(productId: string): boolean {
  return getFavorites().includes(productId);
}
