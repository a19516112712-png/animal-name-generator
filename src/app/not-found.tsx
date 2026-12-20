import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found — BestAnimalNames",
  robots: "noindex, follow",
};

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Page Not Found</h1>
      <p className="text-gray-600 mb-8 max-w-md mx-auto">
        The page you are looking for does not exist or has been retired as part of our curated flagship library.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link href="/" prefetch={false} className="inline-block bg-primary text-white font-semibold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors">
          ← Back to Home
        </Link>
        <Link href="/name-finder/" prefetch={false} className="inline-block bg-indigo-50 text-primary font-semibold px-6 py-3 rounded-full hover:bg-indigo-100 transition-colors">
          ✨ Open Name Finder Studio
        </Link>
        <Link href="/animals/" prefetch={false} className="inline-block bg-gray-100 text-gray-800 font-semibold px-6 py-3 rounded-full hover:bg-gray-200 transition-colors">
          Browse All 40 Animals →
        </Link>
      </div>
    </div>
  );
}
