import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Navbar, { type NavMenus } from "@/components/Navbar";
import Footer from "@/components/Footer";
import AppTabBar from "@/components/AppTabBar";
import FreeMockPopup from "@/components/FreeMockPopup";
import { getWarmupTest } from "@/lib/liveMock";
import { parseUtcTimestamp } from "@/lib/timestamps";
import InstallPrompt from "@/components/InstallPrompt";
import WhatsAppButton from "@/components/WhatsAppButton";
import ServiceWorkerRegister from "@/components/ServiceWorkerRegister";
import ScrollUnlock from "@/components/ScrollUnlock";
import Clarity from "@/components/Clarity";
import { getActiveOffer } from "@/lib/coupons";
import OfferBar from "@/components/OfferBar";
import FinalMonthBar, { type FinalMonthItem } from "@/components/FinalMonthBar";
import { getActivePackages, formatINR, isListed, type Package } from "@/lib/packages";
import { examProducts, productHref } from "@/lib/catalog";
import { getPriceInfo } from "@/lib/pricing";
import { PERSON_ID, socialProfiles } from "@/lib/seo";

const siteUrl = "https://www.ukpscdecoded.in";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f8f7f3",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "UKPSC Decoded: Lower PCS, RO/ARO & Upper PCS Preparation by UKPSC Rank 9",
    template: "%s | UKPSC Decoded",
  },
  description:
    "UKPSC Lower PCS 2026, RO/ARO and Upper PCS preparation in Hindi and English by Bhanu Joshi (UKPSC Rank 9): courses, test series, free Lower PCS mock, Uttarakhand GK quiz, PYQ tracker and the Uttarakhand Decoded book.",
  keywords: [
    "UKPSC",
    "UKPSC Lower PCS 2026",
    "UKPSC RO ARO",
    "Lower PCS course",
    "Lower PCS test series",
    "UKPSC preparation",
    "Uttarakhand GK",
    "Uttarakhand exam",
    "UKPSC PCS",
    "Lower PCS",
    "RO ARO",
    "UKSSSC",
    "Uttarakhand book",
    "UKPSC Decoded",
    "Uttarakhand current affairs",
    "UKPSC syllabus 2026",
    "Uttarakhand history",
    "Uttarakhand geography",
    "UKPSC previous year questions",
    "PYQ UKPSC",
    "Uttarakhand GK book",
    "best book for UKPSC",
    "UKPSC online coaching",
    "free UKPSC videos",
  ],
  authors: [{ name: "UKPSC Decoded", url: siteUrl }],
  // iPhone "Add to Home Screen": open full-screen with the app's own name.
  appleWebApp: { capable: true, title: "UKPSC Decoded", statusBarStyle: "default" },
  creator: "UKPSC Decoded",
  publisher: "UKPSC Decoded",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    // No fixed url/title/description here: pages inherit openGraph, so fixed values made
    // every shared page (WhatsApp, Facebook) show the home page. Without them, apps use
    // the page's own <title> and description; pages may still set their own openGraph.
    siteName: "UKPSC Decoded",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@ukpscdecoded",
  },
  verification: {
    // Add your Google Search Console verification code here once you have it
    // google: "your-verification-code",
  },
  category: "education",
};

// JSON-LD Structured Data for the organization
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
  "@type": "EducationalOrganization",
  "@id": `${siteUrl}/#organization`,
  name: "UKPSC Decoded",
  url: siteUrl,
  logo: `${siteUrl}/icons/icon-512.png`,
  founder: { "@type": "Person", "@id": PERSON_ID, name: "Bhanu Joshi", url: `${siteUrl}/bhanu-joshi` },
  alternateName: ["ukpscdecoded.in", "UKPSC Decoded by Bhanu Joshi"],
  // Plain, factual wording: AI assistants quote descriptions like this one as they are.
  description:
    "Online preparation platform for Uttarakhand state exams (UKPSC Upper PCS, Lower PCS, RO/ARO, TRI and UKSSSC Group C): test series, video courses with Hindi and English notes, and the Uttarakhand Decoded book, by Bhanu Joshi (UKPSC Rank 9).",
  slogan: "Study smarter, not longer",
  knowsAbout: ["UKPSC Upper PCS", "UKPSC Lower PCS", "UKPSC RO/ARO", "UKPSC Tax & Revenue Inspector", "UKSSSC Group C", "Uttarakhand GK", "CSAT", "General Hindi"],
  // YouTube, Instagram, Facebook, Telegram and the Amazon book (content/settings.json → social).
  sameAs: socialProfiles(),
  address: {
    "@type": "PostalAddress",
    addressRegion: "Uttarakhand",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "State",
    name: "Uttarakhand",
  },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "UKPSC Decoded",
      url: siteUrl,
      inLanguage: ["en-IN", "hi-IN"],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

// Self-hosted by Next.js (no render-blocking request to Google Fonts on each visit).
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

/**
 * The layout reads no cookies, so every public page can be built once and
 * served from Vercel's cache to all visitors (re-built in the background at
 * most every 5 minutes, which is how price or banner changes appear).
 * Who is logged in is worked out in the browser (src/lib/session-client.ts).
 * Pages that read the login cookie themselves (student area, checkout,
 * /revision, /mahasangram, /courses/[slug]) still run on every visit.
 */
export const revalidate = 300;

/**
 * Offers for the top bar: the Upper PCS cut prices (till 29 Nov) and the Lower PCS
 * early-bird prices (till their founding_ends_at, 6 Dec), each with what it sold for before.
 * Only offers running right now are shown; prices come from the database.
 */
function getFinalMonthItems(pkgs: Package[]): FinalMonthItem[] {
  const upperOn = Date.now() <= new Date("2026-11-29T23:59:59+05:30").getTime();
  const show: [string, string, "upper" | "lower"][] = [
    ["revision-test-series", "Revision Test Series 2026", "upper"],
    ["mock-mahasangram", "Rank Challenge 2026", "upper"],
    ["lower-pcs-complete", "Lower PCS Complete · early bird", "lower"],
    ["three-exam-complete", "3-Exam Complete · early bird", "lower"],
    ["crash-course", "Crash Course", "upper"],
    ["complete-prelims-pack", "Complete Prelims Pack", "upper"],
    ["premium-test-series", "Premium Test Series", "upper"],
    ["uttarakhand-crash-course", "Uttarakhand Crash Course", "upper"],
    ["national-crash-course", "National Crash Course", "upper"],
  ];
  return show.flatMap(([slug, label, exam]) => {
    if (exam === "upper" && !upperOn) return [];
    const p = pkgs.find((x) => x.slug === slug);
    if (!p || !isListed(p)) return [];
    const info = getPriceInfo(p);
    // Only offers with a cut price running now (phase 38 / 47 / 47g).
    if (!info.isFounding || !info.regularPrice || info.regularPrice <= info.amount) return [];
    const href = slug === "revision-test-series" ? "/revision" : slug === "mock-mahasangram" ? "/mahasangram" : `/courses/${slug}`;
    return [{ label, price: formatINR(info.amount), was: formatINR(info.regularPrice), href }];
  });
}

/** Products in each exam menu (packages.metadata.exam_tab), in the store's own order; only those still on sale. */
function getNavMenus(pkgs: Package[]): NavMenus {
  const item = (p: Package) => ({
    href: productHref(p),
    label: p.slug === "mock-mahasangram" ? "All Uttarakhand Rank Challenge 2026" : p.package_name,
  });
  return {
    lower: examProducts(pkgs, "lower").map(item),
    tri: examProducts(pkgs, "tri").map(item),
    uksssc: examProducts(pkgs, "uksssc").map(item),
    upper: examProducts(pkgs, "upper").map(item),
    individual: examProducts(pkgs, "individual").map(item),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [packages, offer, warmup] = await Promise.all([
    getActivePackages().catch(() => [] as Package[]),
    getActiveOffer().catch(() => null),
    getWarmupTest().catch(() => null),
  ]);
  const finalMonth = getFinalMonthItems(packages);
  const warmupOpen = !!warmup?.rank_until && Date.now() < parseUtcTimestamp(warmup.rank_until).getTime();

  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/icons/icon-16.png" />
        <link rel="apple-touch-icon" href="/icons/icon-180.png" />
        <link rel="manifest" href="/manifest.json" />
        {/* Android app: it opens /app?source=app and sends an android-app:// referrer; the flag lives
            in sessionStorage (the app's own tab), so the normal browser never gets it. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var s=sessionStorage;if(/[?&]source=app\\b/.test(location.search)||document.referrer.indexOf("android-app://in.ukpscdecoded.app")===0)s.setItem("ukd-app","1");if(s.getItem("ukd-app")==="1")document.documentElement.setAttribute("data-app","")}catch(e){}',
          }}
        />
        {/* Site language: the visitor's saved choice, else Hindi when the phone is set to Hindi. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{var l=localStorage.getItem("ukd-site-lang");if(!l&&/^hi/i.test(navigator.language||""))l="hi";if(l==="hi")document.documentElement.setAttribute("data-lang","hi")}catch(e){}',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Website tracking: AiSensy's code, pasted as AiSensy gives it (Settings → Website code),
            just before </head> on every page. The same code shows AiSensy's WhatsApp chat widget
            when "Add WhatsApp chat widget" is on in AiSensy. AiSensy only accepts www.ukpscdecoded.in. */}
        <script
          id="aisensy-website-tracking"
          dangerouslySetInnerHTML={{
            __html: `window.AisensyConfig = { baseUrl: 'https://backend.aisensy.com' };
!function(a,i,s,e){a.Aisensy=a.Aisensy||{q:[],init:function(){this.q.push(['init'].concat([].slice.call(arguments)))},track:function(){this.q.push(['track'].concat([].slice.call(arguments)))}};
var d=i.createElement(s);d.async=1;d.src=e;var f=i.getElementsByTagName(s)[0];f.parentNode.insertBefore(d,f);
}(window,document,'script','https://d1fviw7lxswn81.cloudfront.net/system/aisensy.min.js');
Aisensy.init('SIG-ohrNxvTmis');`,
          }}
        />
      </head>
      <body>
        {offer && <OfferBar code={offer.code} percentOff={offer.percent_off} expiresAt={offer.expires_at} />}
        {!offer && finalMonth.length > 0 && <FinalMonthBar items={finalMonth} />}
        <Navbar menus={getNavMenus(packages)} />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <AppTabBar />
        {warmup && warmupOpen && (
          <FreeMockPopup testId={warmup.id} closesAt={warmup.rank_until!} totalQuestions={warmup.question_count || warmup.total_questions} />
        )}
        <WhatsAppButton />
        <InstallPrompt />
        <ServiceWorkerRegister />
        <ScrollUnlock />
        <Clarity />
      </body>
    </html>
  );
}
