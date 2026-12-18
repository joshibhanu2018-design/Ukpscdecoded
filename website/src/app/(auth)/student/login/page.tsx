import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getUserFromSession, SESSION_COOKIE_NAME } from "@/lib/auth-utils";
import OtpLoginForm from "@/components/OtpLoginForm";
import T from "@/components/T";
import { whatsappLoginEnabled } from "@/lib/whatsapp";
import { formatINR, getPackageBySlug } from "@/lib/packages";
import { getPriceInfo } from "@/lib/pricing";
import { courseHeader } from "@/lib/course-display";
import { productHref } from "@/lib/catalog";
import Link from "@/components/Link";

export const metadata: Metadata = {
  title: "Login / Register",
  description: "Log in or create your UKPSC Decoded account with a one-time email code.",
};

export default async function StudentLoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  // Only same-site paths — never an open redirect to another domain.
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/test-platform";

  const user = await getUserFromSession((await cookies()).get(SESSION_COOKIE_NAME)?.value);
  if (user) redirect(safeNext);
  const whatsapp = whatsappLoginEnabled();

  // Came from a Buy Now button: keep the course and price in view while logging in.
  const checkoutSlug = safeNext.match(/^\/checkout\/([a-z0-9-]+)$/i)?.[1];
  const buying = checkoutSlug ? await getPackageBySlug(checkoutSlug).catch(() => null) : null;

  return (
    <>
    {buying && (
      <div className="mb-4 rounded-2xl border border-saffron-400/40 bg-saffron-400/10 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-saffron-300">
          <T en="You are buying" hi="आप खरीद रहे हैं" />
        </p>
        <div className="mt-1 flex items-baseline justify-between gap-3">
          <p className="font-bold leading-snug text-white">{courseHeader(buying).title}</p>
          <p className="flex-shrink-0 text-lg font-bold text-white">{formatINR(getPriceInfo(buying).amount)}</p>
        </div>
        <ol className="mt-3 flex items-center gap-2 text-xs text-graphite-300">
          <li className="rounded-full bg-saffron-400 px-2.5 py-1 font-semibold text-graphite-900">
            <T en="1. Log in" hi="1. लॉगिन" />
          </li>
          <li aria-hidden="true">→</li>
          <li className="rounded-full border border-graphite-700 px-2.5 py-1">
            <T en="2. Pay & start" hi="2. भुगतान करें और शुरू करें" />
          </li>
        </ol>
        <Link href={productHref(buying)} className="mt-3 inline-block text-xs text-graphite-300 underline">
          <T en="Back to course details" hi="कोर्स की जानकारी पर वापस" />
        </Link>
      </div>
    )}
    <div className="rounded-2xl border border-graphite-800 bg-graphite-900/60 p-6 shadow-xl sm:p-8">
      <div className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-white">
          <T en="Login / Register" hi="लॉगिन / रजिस्टर" />
        </h1>
        <p className="mt-2 text-sm text-graphite-300">
          {whatsapp ? (
            <T en="No password needed — we'll send you a code on WhatsApp or email." hi="पासवर्ड की ज़रूरत नहीं — हम WhatsApp या ईमेल पर एक कोड भेजेंगे।" />
          ) : (
            <T en="No password needed — we'll email you a code." hi="पासवर्ड की ज़रूरत नहीं — हम आपके ईमेल पर एक कोड भेजेंगे।" />
          )}
        </p>
      </div>
      <OtpLoginForm next={safeNext} whatsapp={whatsapp} />
      <p className="mt-5 text-center text-xs leading-snug text-graphite-300">
        <T en="One account works on up to 2 devices at a time. Logging in on a third logs out the oldest." hi="एक अकाउंट एक समय में 2 डिवाइस पर चलता है। तीसरे पर लॉगिन करने से सबसे पुराना लॉगआउट हो जाएगा।" />
      </p>
    </div>
    </>
  );
}
