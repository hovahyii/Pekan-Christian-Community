interface DevotionImageData {
  image_url?: unknown;
  shareable_image?: unknown;
}

export function getDevotionImage(devotion: DevotionImageData): string | null {
  for (const value of [devotion.image_url, devotion.shareable_image]) {
    if (typeof value !== 'string' || !value.trim()) continue;
    try {
      const url = new URL(value.trim());
      if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
    } catch {
      // Missing or malformed image fields should not break the devotion page.
    }
  }
  return null;
}
