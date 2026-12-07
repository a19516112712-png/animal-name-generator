import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const FLAGSHIP_ANIMALS = new Set([
  "dog", "cat", "rabbit", "hamster", "horse", "parrot", "fox", "bear", "wolf", "lion",
  "tiger", "panda", "owl", "penguin", "dolphin", "turtle", "goldfish", "betta-fish", "gecko", "snake",
  "hedgehog", "guinea-pig", "ferret", "chinchilla", "duck", "chicken", "goat", "pig", "cow", "sheep",
  "frog", "axolotl", "dragon", "unicorn", "phoenix", "monkey", "elephant", "giraffe", "koala", "otter",
]);

const FLAGSHIP_GUIDES = new Set([
  "how-to-name-your-dog",
  "how-to-name-your-cat",
  "how-to-name-birds-and-parrots",
  "naming-small-pets-guide",
  "naming-reptiles-and-aquarium-pets",
  "japanese-animal-names",
  "mythological-animal-names",
  "multi-pet-household-naming",
]);

const FLAGSHIP_BLOGS = new Set([
  "complete-guide-choosing-pet-name",
  "teach-your-pet-its-name",
  "top-dog-names-by-personality",
  "unique-cat-names-stand-out",
  "nature-inspired-animal-names",
  "food-names-for-pets-delicious",
  "norse-viking-animal-names",
  "literary-animal-names-books",
  "color-based-animal-names",
  "rescue-pet-renaming-guide",
  "short-one-syllable-pet-names",
  "farm-and-backyard-animal-names",
]);

const NAME_TYPE_PREFIXES = ["male-", "female-", "cute-", "funny-", "fantasy-", "unique-", "cool-", "baby-"];

const LEGACY_REDIRECTS: Record<string, string> = {
  "/terms-of-service": "/terms/",
  "/funny-animal-names": "/animals/",
  "/cute-animal-names": "/animals/",
  "/male-animal-names": "/animals/",
  "/female-animal-names": "/animals/",
  "/fantasy-animal-names": "/animals/",
  "/baby-animal-names": "/animals/",
  "/cool-animal-names": "/animals/",
  "/unique-animal-names": "/animals/",
  "/blog/top-100-dog-names-2024": "/blog/top-dog-names-by-personality/",
  "/blog/mythological-animal-names": "/guide/mythological-animal-names/",
  "/blog/japanese-animal-names-meanings": "/guide/japanese-animal-names/",
  "/blog/best-dog-names-by-breed": "/blog/top-dog-names-by-personality/",
  "/blog/cat-names-by-color-coat-patterns": "/blog/color-based-animal-names/",
  "/blog/best-bird-names-by-species": "/guide/how-to-name-birds-and-parrots/",
  "/blog/best-fish-names-complete-guide": "/guide/naming-reptiles-and-aquarium-pets/",
  "/blog/reptile-amphibian-naming-guide": "/guide/naming-reptiles-and-aquarium-pets/",
  "/blog/bunny-names-by-personality-rabbit-guide": "/guide/naming-small-pets-guide/",
  "/blog/cute-hamster-names-for-kids": "/guide/naming-small-pets-guide/",
  "/blog/farm-animal-names-barnyard-companions": "/blog/farm-and-backyard-animal-names/",
  "/blog/short-animal-names-one-syllable-ideas": "/blog/short-one-syllable-pet-names/",
  "/blog/best-animal-names-for-rescue-animals": "/blog/rescue-pet-renaming-guide/",
};

function goneResponse(): NextResponse {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="robots" content="noindex, follow" />
  <title>Page Removed — BestAnimalNames</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #1e293b; display: flex; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 24px; }
    .card { max-width: 480px; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 32px; text-align: center; box-shadow: 0 4px 20px rgba(0,0,0,0.04); }
    h1 { margin: 0 0 12px; font-size: 24px; }
    p { color: #64748b; line-height: 1.6; margin: 0 0 24px; }
    a { display: inline-block; background: #4f46e5; color: #fff; text-decoration: none; font-weight: 600; padding: 10px 22px; border-radius: 9999px; margin: 4px; }
    a.secondary { background: #f1f5f9; color: #334155; }
  </style>
</head>
<body>
  <div class="card">
    <h1>This Page Has Been Retired</h1>
    <p>We streamlined BestAnimalNames to focus on our curated flagship animal guides, interactive Name Finder Studio, and editorial articles.</p>
    <a href="/">Go to Homepage</a>
    <a href="/name-finder/" class="secondary">Open Name Finder</a>
  </div>
</body>
</html>`;

  return new NextResponse(html, {
    status: 410,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, follow",
      "Cache-Control": "public, max-age=86400",
    },
  });
}

export function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const host = request.headers.get("host") || "";

  // 1. Canonicalize www -> apex (301)
  if (host === "www.bestanimalnames.com") {
    const target = new URL(url.pathname + url.search, "https://bestanimalnames.com");
    return NextResponse.redirect(target, 301);
  }

  const rawPath = url.pathname;
  const normalized = rawPath.length > 1 && rawPath.endsWith("/") ? rawPath.slice(0, -1) : rawPath;

  // 2. Explicit legacy redirects
  const explicitTarget = LEGACY_REDIRECTS[normalized];
  if (explicitTarget) {
    return NextResponse.redirect(new URL(explicitTarget, url.origin), 301);
  }

  // 3. Permanently retired thin programmatic prefixes -> 410 Gone
  if (
    normalized.startsWith("/startswith/") ||
    normalized === "/startswith" ||
    normalized.startsWith("/length/") ||
    normalized === "/length" ||
    normalized.startsWith("/ideas/") ||
    normalized === "/ideas" ||
    normalized.startsWith("/category/") ||
    normalized === "/category"
  ) {
    return goneResponse();
  }

  // 4. Animal routes: /animal/:slug(/facts)?
  const animalMatch = normalized.match(/^\/animal\/([^/]+)(\/facts)?$/);
  if (animalMatch) {
    const slug = animalMatch[1];
    const isFacts = Boolean(animalMatch[2]);
    if (FLAGSHIP_ANIMALS.has(slug)) {
      if (isFacts) {
        return NextResponse.redirect(new URL(`/animal/${slug}/`, url.origin), 301);
      }
      return NextResponse.next();
    }
    return goneResponse();
  }

  // 5. Guide routes: /guide/:slug
  const guideMatch = normalized.match(/^\/guide\/([^/]+)$/);
  if (guideMatch) {
    if (FLAGSHIP_GUIDES.has(guideMatch[1])) {
      return NextResponse.next();
    }
    return goneResponse();
  }

  // 6. Blog routes: /blog/:slug
  const blogMatch = normalized.match(/^\/blog\/([^/]+)$/);
  if (blogMatch) {
    if (FLAGSHIP_BLOGS.has(blogMatch[1])) {
      return NextResponse.next();
    }
    return goneResponse();
  }

  // 7. Legacy /{type}-{animal}-names or /{animal}-names
  const namesMatch = normalized.match(/^\/([a-z0-9-]+)-names$/);
  if (namesMatch) {
    let candidate = namesMatch[1];
    if (FLAGSHIP_ANIMALS.has(candidate)) {
      return NextResponse.redirect(new URL(`/animal/${candidate}/`, url.origin), 301);
    }
    for (const prefix of NAME_TYPE_PREFIXES) {
      if (candidate.startsWith(prefix)) {
        const stripped = candidate.slice(prefix.length);
        if (FLAGSHIP_ANIMALS.has(stripped)) {
          return NextResponse.redirect(new URL(`/animal/${stripped}/`, url.origin), 301);
        }
      }
    }
    return goneResponse();
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|robots.txt|ads.txt|manifest.json|sitemap.*\\.xml|pins/|ae9dc27df3cf412eb219cf1e7be16353\\.txt).*)",
  ],
};
