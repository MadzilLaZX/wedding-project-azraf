/**
 * Fetches Fraunces Italic (Latin subset, WOFF) for next/og image generation —
 * satori can't read the woff2 that next/font serves. Runs at build time only, because the image
 * routes are static. If the fetch fails, it returns null and the image falls
 * back to the default font instead of failing the build.
 */
export async function loadFrauncesItalic(): Promise<ArrayBuffer | null> {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@1,400&display=swap",
      // An old UA makes Google Fonts answer with WOFF rather than woff2.
      { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1) AppleWebKit/534.30 (KHTML, like Gecko) Safari/534.30" } }
    ).then((r) => r.text());
    const url = css.match(/\/\* latin \*\/[^}]*?src:\s*url\(([^)]+)\)/)?.[1];
    if (!url) return null;
    return await fetch(url).then((r) => r.arrayBuffer());
  } catch {
    return null;
  }
}
