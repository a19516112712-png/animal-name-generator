import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Cookie Policy — BestAnimalNames",
  description:
    "BestAnimalNames Cookie Policy explaining browser storage, Google Analytics, Google AdSense advertising cookies, and how to control your preferences.",
  openGraph: {
    title: "Cookie Policy — BestAnimalNames",
    description: "How BestAnimalNames.com uses browser storage, analytics, and advertising cookies.",
  },
  alternates: { canonical: "https://bestanimalnames.com/cookie-policy/" },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://bestanimalnames.com/" },
    { "@type": "ListItem", position: 2, name: "Cookie Policy", item: "https://bestanimalnames.com/cookie-policy/" },
  ],
};

export default function CookiePolicyPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema) }} />
      <nav className="max-w-7xl mx-auto px-4 py-3 text-sm text-gray-500 flex gap-1 flex-wrap" aria-label="Breadcrumb">
        <Link href="/" prefetch={false} className="hover:text-primary">Home</Link>
        <span className="text-gray-300">/</span>
        <span className="text-gray-800 font-medium">Cookie Policy</span>
      </nav>
      <section className="bg-gradient-to-br from-primary to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-14 text-center">
          <h1 className="text-4xl font-extrabold mb-4">🍪 Cookie Policy</h1>
          <p className="text-indigo-100 text-lg max-w-xl mx-auto">
            How BestAnimalNames.com uses browser storage, analytics, and advertising cookies.
          </p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-gray-600 leading-relaxed">
        <p className="text-sm text-gray-400">Last updated: December 20, 2026</p>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">1. What Are Cookies &amp; Local Storage?</h2>
          <p>
            Cookies are small text files stored by your browser when you visit websites. Modern browsers also provide local storage (<code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">localStorage</code>) so interactive features can remember your preferences on your device without creating an account.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">2. Essential Local Browser Storage</h2>
          <p>
            When you save favorite names in our Pet Name Finder Studio, your browser stores your shortlist locally under the key{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">ban_studio_favorites_v1</code>. This data stays strictly on your device and can be cleared anytime using the &ldquo;Clear&rdquo; button or your browser settings.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">3. Google Analytics Cookies</h2>
          <p>
            We use Google Analytics 4 to understand aggregated site traffic and improve our guides. Google Analytics may set cookies such as{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">_ga</code> and{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">_ga_*</code> to measure visits and page views.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">4. Google AdSense Advertising Cookies</h2>
          <p>
            We partner with Google AdSense to display advertisements that keep BestAnimalNames free. Google and its partners may use cookies (such as{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">__gads</code>,{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">__gpi</code>, and{" "}
            <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">IDE</code>) to serve relevant ads and limit ad repetition.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">5. Managing Your Preferences</h2>
          <p>
            <strong>Browser controls:</strong> You can block or delete cookies and site data anytime in Chrome, Safari, Firefox, or Edge settings.
          </p>
          <p className="mt-2">
            <strong>Opt out of Google Analytics:</strong> Use the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Google Analytics Opt-out Browser Add-on
            </a>.
          </p>
          <p className="mt-2">
            <strong>Opt out of personalized ads:</strong> Visit{" "}
            <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              Google Ads Settings
            </a>{" "}
            or{" "}
            <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-primary underline">
              aboutads.info
            </a>.
          </p>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">6. Contact</h2>
          <p>
            See our <Link href="/privacy-policy/" prefetch={false} className="text-primary underline">Privacy Policy</Link> for full details, or email <strong>support@bestanimalnames.com</strong>.
          </p>
        </div>
      </section>
    </>
  );
}
