/**
 * Title & Intro De-Templatization Utility
 *
 * Provides distinct title structures and intro paragraphs seeded deterministically
 * from the animal slug, with clean category normalization (no "Cute Names Names" typos).
 */

function hashStr(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

function pick<T>(arr: T[], seed: number): T {
  return arr[seed % arr.length];
}

/** Normalize "Cute Names" -> "Cute" so templates never produce "Cute Names Names" */
function normalizeCategory(category?: string): string | undefined {
  if (!category) return undefined;
  const cleaned = category.replace(/\s+names$/i, "").trim();
  return cleaned || undefined;
}

type TitleFn = (animal: string, icon: string, category?: string) => string;

const TITLE_VARIANTS: TitleFn[] = [
  (a, i) => `The Complete Guide to Naming Your ${a} — 160+ Handpicked Ideas ${i}`,
  (a, i) => `${a} Names: 160+ Best, Cute, Unique & Funny Ideas ${i}`,
  (a, i) => `What to Name Your ${a}? 160+ Names Organized by Style & Personality ${i}`,
  (a, i) => `Best ${a} Name Ideas for Every Personality (160+ Picks) ${i}`,
  (a, i) => `Looking for ${a} Names? Here Are 160+ That Actually Work ${i}`,
  (a, i) => `From Classic to Creative: 160+ ${a} Names You'll Love ${i}`,
  (a, i) => `The Ultimate ${a} Name Collection: Male, Female, Cute & More ${i}`,
  (a, i) => `Name Your ${a} with Confidence: 160+ Curated Name Ideas ${i}`,
  (a, i) => `${a} Name Inspiration: 160+ Names Sorted by Vibe & Style ${i}`,
  (a, i) => `Need a Name for Your ${a}? Start Here — 160+ Ideas ${i}`,
];

const CATEGORY_TITLE_VARIANTS: TitleFn[] = [
  (a, i, cat) => `${cat} ${a} Names: Top Picks That Stand Out ${i}`,
  (a, i, cat) => `Best ${cat} Names for Your ${a} — Handpicked Collection ${i}`,
  (a, i, cat) => `${cat} ${a} Name Ideas That Are Anything But Boring ${i}`,
  (a, i, cat) => `Our Favorite ${cat} Names for ${a}s ${i}`,
  (a, i, cat) => `${cat} Names for ${a}s: A Curated List You Can Trust ${i}`,
  (a, i, cat) => `Looking for ${cat} ${a} Names? Here's Our Best Collection ${i}`,
  (a, i, cat) => `Top ${cat} ${a} Names Worth Considering ${i}`,
  (a, i, cat) => `${cat} ${a} Name Generator: Find the Perfect Fit ${i}`,
];

type IntroFn = (animal: string, icon: string, category?: string) => string;

const INTRO_VARIANTS: IntroFn[] = [
  (a, _i, c) => {
    const label = c ? `${c.toLowerCase()} ${a.toLowerCase()}` : a.toLowerCase();
    return `Finding the right name for your ${a.toLowerCase()} can feel surprisingly hard. The best name fits their personality, sounds natural when you call it out loud, and makes you smile every day. We put together this curated collection of ${label} names so you can compare thoughtful ideas in one place.`;
  },
  (a, _i, c) => {
    const label = c ? `${c.toLowerCase()} ${a.toLowerCase()}` : a.toLowerCase();
    return `We reviewed hundreds of real-world ${a.toLowerCase()} names from pet owners, shelters, and naming traditions, narrowing them down to memorable picks that work in everyday life. Browse our ${label} names below to find a match for your ${a.toLowerCase()}'s personality.`;
  },
  (a, _i, c) => {
    const label = c ? `${c.toLowerCase()} ${a.toLowerCase()}` : a.toLowerCase();
    return `Naming a ${a.toLowerCase()} is one of the best parts of welcoming a new companion. Whether you want something classic, playful, or distinctive, these ${label} names are organized for quick browsing so you can shortlist your favorites and test how they sound.`;
  },
  (a, _i, c) => {
    const label = c ? `${c.toLowerCase()} ${a.toLowerCase()}` : a.toLowerCase();
    const scope = c
      ? `curated ${c.toLowerCase()} options`
      : `160+ options across eight distinct styles: male, female, cute, funny, unique, cool, fantasy, and baby`;
    return `A great ${a.toLowerCase()} name reflects character and strengthens your bond. Our ${label} name collection offers ${scope}. Try saying your top picks out loud and see which one feels right.`;
  },
  (a, _i, c) => {
    const label = c ? `${c.toLowerCase()} ${a.toLowerCase()}` : a.toLowerCase();
    return `Every ${a.toLowerCase()} name tells a small story — inspired by appearance, temperament, nature, or favorite cultural references. Explore our handpicked ${label} names below and discover the one that fits best.`;
  },
];

type MetaDescFn = (animal: string) => string;

const META_DESC_VARIANTS: MetaDescFn[] = [
  (a) => `Discover the perfect name for your ${a.toLowerCase()} — 160+ handpicked ideas across male, female, cute, funny, unique, and more. Free and curated.`,
  (a) => `Looking for a great ${a.toLowerCase()} name? Browse 160+ curated name ideas sorted by style to match your ${a.toLowerCase()}'s personality.`,
  (a) => `From cute to cool, classic to creative — find the ideal ${a.toLowerCase()} name in our curated collection of 160+ names organized by style.`,
  (a) => `Name your ${a.toLowerCase()} with confidence. Browse 160+ handpicked male, female, cute, funny, and unique ${a.toLowerCase()} names plus practical naming tips.`,
  (a) => `Need the perfect name for your ${a.toLowerCase()}? Explore 160+ curated names and naming tips covering every personality and style.`,
];

export function getPageTitle(animalSlug: string, displayName: string, icon: string, categoryLabel?: string): string {
  const seed = hashStr(animalSlug);
  const cleanCat = normalizeCategory(categoryLabel);
  if (cleanCat) {
    return pick(CATEGORY_TITLE_VARIANTS, seed)(displayName, icon, cleanCat);
  }
  return pick(TITLE_VARIANTS, seed)(displayName, icon);
}

export function getPageIntro(animalSlug: string, displayName: string, icon: string, categoryLabel?: string): string {
  const seed = hashStr(animalSlug + "_intro");
  const cleanCat = normalizeCategory(categoryLabel);
  return pick(INTRO_VARIANTS, seed)(displayName, icon, cleanCat);
}

export function getMetaDescription(animalSlug: string, displayName: string): string {
  return pick(META_DESC_VARIANTS, hashStr(animalSlug + "_meta"))(displayName);
}

export { hashStr, pick };
