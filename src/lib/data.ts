import flagshipNamesRaw from "@/data/flagship-names.json";
import {
  ANIMAL_GROUPS,
  FLAGSHIP_PROFILES,
  FLAGSHIP_SLUGS,
  type AnimalGroup,
  type NameHighlight,
  type SpeciesProfile,
} from "@/data/flagship-profiles";
import { GUIDES, type GuideArticle } from "@/data/guides-content";
import { BLOG_POSTS, type BlogArticle } from "@/data/blog-content";

export type { AnimalGroup, NameHighlight, SpeciesProfile, GuideArticle, BlogArticle };
export { ANIMAL_GROUPS, FLAGSHIP_SLUGS };

export interface RawAnimalNames {
  slug: string;
  displayName: string;
  icon: string;
  maleNames: string[];
  femaleNames: string[];
  cuteNames: string[];
  funnyNames: string[];
  fantasyNames: string[];
  uniqueNames: string[];
  coolNames: string[];
  babyNames: string[];
}

export interface FlagshipAnimal extends RawAnimalNames {
  group: AnimalGroup;
  tagline: string;
  aboutSpecies: string;
  soundAdvice: string;
  namingTips: string[];
  highlights: NameHighlight[];
  faq: { q: string; a: string }[];
  relatedGuideSlug: string;
}

export interface NameCategoryMeta {
  key: "male" | "female" | "cute" | "funny" | "fantasy" | "unique" | "cool" | "baby";
  label: string;
  shortLabel: string;
  emoji: string;
  field: keyof RawAnimalNames;
  bg: string;
}

export const NAME_CATEGORIES: NameCategoryMeta[] = [
  { key: "male", label: "Male Names", shortLabel: "Male", emoji: "♂️", field: "maleNames", bg: "bg-blue-50/70" },
  { key: "female", label: "Female Names", shortLabel: "Female", emoji: "♀️", field: "femaleNames", bg: "bg-pink-50/70" },
  { key: "cute", label: "Cute Names", shortLabel: "Cute", emoji: "💕", field: "cuteNames", bg: "bg-purple-50/70" },
  { key: "funny", label: "Funny Names", shortLabel: "Funny", emoji: "😂", field: "funnyNames", bg: "bg-amber-50/70" },
  { key: "unique", label: "Unique Names", shortLabel: "Unique", emoji: "🌟", field: "uniqueNames", bg: "bg-teal-50/70" },
  { key: "cool", label: "Cool Names", shortLabel: "Cool", emoji: "😎", field: "coolNames", bg: "bg-slate-100/80" },
  { key: "fantasy", label: "Fantasy Names", shortLabel: "Fantasy", emoji: "🧙", field: "fantasyNames", bg: "bg-indigo-50/70" },
  { key: "baby", label: "Baby Names", shortLabel: "Baby", emoji: "🍼", field: "babyNames", bg: "bg-rose-50/70" },
];

const RAW_MAP = flagshipNamesRaw as Record<string, RawAnimalNames>;

const ALL_ANIMALS_LIST: FlagshipAnimal[] = FLAGSHIP_SLUGS.map((slug) => {
  const raw = RAW_MAP[slug];
  const profile = FLAGSHIP_PROFILES[slug];
  return {
    ...raw,
    ...profile,
  };
});

const ANIMAL_MAP = new Map<string, FlagshipAnimal>(ALL_ANIMALS_LIST.map((a) => [a.slug, a]));

export function getAllAnimals(): FlagshipAnimal[] {
  return ALL_ANIMALS_LIST;
}

export function getAnimalBySlug(slug: string): FlagshipAnimal | null {
  return ANIMAL_MAP.get(slug) ?? null;
}

export function getAnimalsByGroup(group: AnimalGroup): FlagshipAnimal[] {
  return ALL_ANIMALS_LIST.filter((a) => a.group === group);
}

export function getRelatedAnimals(slug: string, count = 8): FlagshipAnimal[] {
  const current = ANIMAL_MAP.get(slug);
  if (!current) return ALL_ANIMALS_LIST.slice(0, count);
  const sameGroup = ALL_ANIMALS_LIST.filter((a) => a.group === current.group && a.slug !== slug);
  const others = ALL_ANIMALS_LIST.filter((a) => a.group !== current.group);
  return [...sameGroup, ...others].slice(0, count);
}

export function getTotalCuratedNameCount(): number {
  let total = 0;
  for (const animal of ALL_ANIMALS_LIST) {
    for (const cat of NAME_CATEGORIES) {
      total += (animal[cat.field] as string[]).length;
    }
  }
  return total;
}

export function getAllGuides(): GuideArticle[] {
  return GUIDES;
}

export function getGuideBySlug(slug: string): GuideArticle | null {
  return GUIDES.find((g) => g.slug === slug) ?? null;
}

export function getAllBlogPosts(): BlogArticle[] {
  return BLOG_POSTS;
}

export function getBlogPostBySlug(slug: string): BlogArticle | null {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

/** Lightweight English syllable estimator for recall-friendly filtering */
export function estimateSyllables(word: string): number {
  const cleaned = word.toLowerCase().replace(/[^a-z\s]/g, "").trim();
  if (!cleaned) return 1;
  return cleaned.split(/\s+/).reduce((total, part) => {
    if (part.length <= 3) return total + 1;
    const stripped = part.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
    const groups = stripped.match(/[aeiouy]{1,2}/g);
    return total + Math.max(1, groups ? groups.length : 1);
  }, 0);
}
