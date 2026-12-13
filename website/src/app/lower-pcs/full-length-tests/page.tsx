import type { Metadata } from "next";
import Link from "@/components/Link";
import { ArrowLeft, ArrowRight, CalendarDays, Lock, Repeat, Star, Trophy } from "lucide-react";
import T from "@/components/T";
import { getActivePackages } from "@/lib/packages";
import { getPriceInfo } from "@/lib/pricing";
import { formatINR } from "@/lib/format";
import { parseUtcTimestamp } from "@/lib/timestamps";
import { FLT_PACKAGE_SLUG, getFltTests, getRankList, rankListHref, type LiveTest, type RankRow } from "@/lib/liveMock";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  alternates: { canonical: "/lower-pcs/full-length-tests" },
  title: "Lower PCS 10 Full Length Tests: timetable and live rank list",
  description:
    "UKPSC Lower PCS 10 Full Length Tests: one new test opens every day, and every test has a live rank list of all students.",
};

const TOP = 10;
const TEST_SERIES_SLUG = "lower-pcs-test-series";

function openDay(value: string | null): string {
  if (!value) return "";
  return parseUtcTimestamp(value).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "Asia/Kolkata",
  });
}

type Row = { test: LiveTest; open: boolean; ranks: RankRow[] };

export default async function FullLengthTestsPage() {
  const [tests, all] = await Promise.all([getFltTests(), getActivePackages()]);
  const now = Date.now();
  const rows: Row[] = await Promise.all(
    tests.map(async (test) => {
      const open = !test.release_at || parseUtcTimestamp(test.release_at).getTime() <= now;
      return { test, open, ranks: open ? await getRankList(test) : [] };
    })
  );

  const pkg = all.find((p) => p.slug === FLT_PACKAGE_SLUG);
  const series = all.find((p) => p.slug === TEST_SERIES_SLUG);
  const seriesPrice = series ? getPriceInfo(series) : null;
  const price = pkg ? getPriceInfo(pkg) : null;
  const was = price && price.isFounding && price.regularPrice && price.regularPrice > price.amount ? price.regularPrice : null;
  const latestOpen = [...rows].reverse().find((r) => r.open && r.ranks.length > 0);

  return (
    <div className="bg-graphite-950 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-4xl space-y-10">
        <Link href="/lower-pcs" className="inline-flex items-center gap-1.5 text-sm text-graphite-300 hover:text-saffron-400">
          <ArrowLeft className="h-4 w-4" /> Lower PCS &amp; RO/ARO
        </Link>

        <div className="text-center">
          <Trophy className="mx-auto h-10 w-10 text-saffron-400" />
          <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-saffron-400">UKPSC Lower PCS · RO/ARO</p>
          <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            <T en="10 Full Length Tests with a live rank list" hi="10 फुल लेंथ टेस्ट, लाइव रैंक लिस्ट के साथ" />
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-graphite-300 sm:text-base">
            <T
              en="One new test opens every morning. Write it when it suits you and see where you stand among all students preparing for Lower PCS."
              hi="हर सुबह एक नया टेस्ट खुलता है। अपनी सुविधा से दें और देखें कि लोअर PCS की तैयारी कर रहे सभी छात्रों में आप कहाँ हैं।"
            />
          </p>
        </div>

        <p className="mx-auto max-w-2xl rounded-xl border border-saffron-400/50 bg-saffron-400/10 px-4 py-3 text-center text-sm font-semibold text-white sm:text-base">
          <T
            en="Built on the latest pattern: the Lower PCS 2025 and Upper PCS 2026 papers."
            hi="नवीनतम पैटर्न पर आधारित: लोअर PCS 2025 और अपर PCS 2026 के पेपर।"
          />
        </p>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: <CalendarDays className="h-5 w-5" />,
              title: "One test a day, 8 am",
              titleHi: "रोज़ एक टेस्ट, सुबह 8 बजे",
              text: "Once a test opens it stays open, so if you join late you can take every test that has opened.",
              textHi: "टेस्ट खुलने के बाद खुला रहता है, इसलिए देर से जुड़ने वाले भी सारे खुले टेस्ट दे सकते हैं।",
            },
            {
              icon: <Trophy className="h-5 w-5" />,
              title: "Rank right after you submit",
              titleHi: "जमा करते ही रैंक",
              text: "Your rank, score and the toppers' list, among everyone who took the same test. It updates as more students join.",
              textHi: "एक ही टेस्ट देने वाले सभी छात्रों में आपकी रैंक, स्कोर और टॉपर्स की सूची। और छात्रों के जुड़ने पर अपडेट होती है।",
            },
            {
              icon: <Repeat className="h-5 w-5" />,
              title: "First attempt counts",
              titleHi: "पहला प्रयास ही गिना जाएगा",
              text: "Only your first attempt is ranked. Retests are for practice and don't change your rank.",
              textHi: "केवल पहला प्रयास रैंक में आता है। दोबारा दिया गया टेस्ट केवल अभ्यास है।",
            },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border border-graphite-800 bg-graphite-900/60 p-4">
              <div className="text-saffron-400">{c.icon}</div>
              <p className="mt-2 font-semibold text-white"><T en={c.title} hi={c.titleHi} /></p>
              <p className="mt-1 text-sm text-graphite-300"><T en={c.text} hi={c.textHi} /></p>
            </div>
          ))}
        </div>

        <section>
          <h2 className="font-display text-xl font-bold text-white"><T en="Timetable" hi="समय सारणी" /></h2>
          <p className="mt-1 text-sm text-graphite-300">
            <T
              en="150 questions, 2 hours, 1/4 negative marking: 100 GS + 50 General Aptitude. Lower PCS Prelims: Sun 27 Dec 2026."
              hi="150 प्रश्न, 2 घंटे, 1/4 ऋणात्मक अंकन: 100 सामान्य अध्ययन + 50 सामान्य बुद्धि। लोअर PCS प्रीलिम्स: रवि 27 दिसंबर 2026।"
            />
          </p>
          {rows.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-graphite-700 p-6 text-center text-sm text-graphite-300">
              The timetable is being set up. Please check again soon.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-graphite-800 overflow-hidden rounded-2xl border border-graphite-800 bg-graphite-900/60">
              {rows.map(({ test, open, ranks }, i) => (
                <li key={test.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-saffron-400/10 text-sm font-bold text-saffron-300">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-white">Full Length Test {i + 1}</p>
                    <p className="text-xs text-graphite-300">
                      {open ? (
                        ranks.length > 0 ? (
                          <>
                            Open · {ranks.length} ranked · top score {ranks[0].score} / {ranks[0].totalMarks}
                          </>
                        ) : (
                          <>Open · be the first to take it</>
                        )
                      ) : (
                        <>Opens {openDay(test.release_at)}, 8 am</>
                      )}
                    </p>
                  </div>
                  {open ? (
                    <div className="flex w-full shrink-0 gap-2 pl-[52px] sm:w-auto sm:pl-0">
                      <Link
                        href={rankListHref(test.id)}
                        className="inline-flex min-h-[40px] items-center rounded-lg border border-graphite-700 px-3 text-xs font-semibold text-graphite-200 hover:border-saffron-400/60"
                      >
                        Rank list
                      </Link>
                      <Link
                        href={`/test-platform/tests/${test.id}`}
                        className="inline-flex min-h-[40px] items-center rounded-lg bg-saffron-400 px-3 text-xs font-bold text-graphite-900 hover:bg-saffron-300"
                      >
                        Take test
                      </Link>
                    </div>
                  ) : (
                    <Lock className="h-4 w-4 shrink-0 text-graphite-400" aria-label="Not open yet" />
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>

        {latestOpen && (
          <section>
            <h2 className="font-display text-xl font-bold text-white">
              {latestOpen.test.test_name.replace(/^Lower PCS /, "")}: <T en="top 10" hi="टॉप 10" />
            </h2>
            <div className="mt-3 overflow-hidden rounded-xl border border-graphite-800">
              {latestOpen.ranks.slice(0, TOP).map((r) => (
                <div key={r.userId} className="flex items-center gap-3 border-b border-graphite-800 px-3 py-2.5 last:border-0">
                  <span className="w-8 shrink-0 text-right font-bold text-saffron-300">{r.rank}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-white">
                      {r.name}
                      {r.rank <= 3 && <Star className="ml-1.5 inline h-4 w-4 fill-saffron-400 text-saffron-400" aria-hidden />}
                    </p>
                    <p className="truncate text-xs text-graphite-400">{r.district ?? "—"}</p>
                  </div>
                  <span className="shrink-0 font-semibold text-white">{r.score}</span>
                </div>
              ))}
            </div>
            <Link href={rankListHref(latestOpen.test.id)} className="mt-2 inline-block text-sm text-saffron-300 hover:underline">
              Full rank list ({latestOpen.ranks.length} students) →
            </Link>
          </section>
        )}

        {series && seriesPrice && (
          <section className="rounded-2xl border border-graphite-800 bg-graphite-900/60 p-5">
            <p className="font-display text-lg font-bold text-white">
              <T en="Want every test, not only the full mocks?" hi="सिर्फ फुल मॉक नहीं, सारे टेस्ट चाहिए?" />
            </p>
            <p className="mt-1 text-sm text-graphite-300">
              <T
                en={<>{series.package_name}: these 10 Full Length Tests plus Uttarakhand, subject-wise, current affairs and CSAT (General Aptitude) sectional tests and the Lower PCS 2025 actual paper.</>}
                hi={<>{series.package_name}: ये 10 फुल लेंथ टेस्ट + उत्तराखंड, विषयवार, करेंट अफेयर्स और CSAT (सामान्य बुद्धि) सेक्शनल टेस्ट और लोअर PCS 2025 का असली पेपर।</>}
              />
            </p>
            <Link
              href={`/courses/${TEST_SERIES_SLUG}`}
              className="mt-3 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-saffron-400 px-5 text-sm font-bold text-saffron-300 hover:bg-saffron-400/10"
            >
              <T en="See the full Test Series" hi="पूरी टेस्ट सीरीज़ देखें" /> · {formatINR(seriesPrice.amount)} <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        )}

        {pkg && price && (
          <section className="rounded-2xl border border-saffron-400/50 bg-gradient-to-r from-saffron-400/15 to-transparent p-5 text-center">
            <p className="font-display text-lg font-bold text-white">{pkg.package_name}</p>
            <p className="mt-1 text-2xl font-bold text-saffron-300">
              {formatINR(price.amount)}{" "}
              {was && <span className="text-base font-normal text-graphite-400 line-through">{formatINR(was)}</span>}
            </p>
            <p className="mt-1 text-xs text-graphite-300">
              <T
                en="Already inside the Lower PCS Test Series and Lower PCS Complete."
                hi="लोअर PCS टेस्ट सीरीज़ और लोअर PCS कम्पलीट में पहले से शामिल।"
              />
            </p>
            <Link
              href={`/courses/${FLT_PACKAGE_SLUG}`}
              className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-saffron-400 px-6 text-sm font-bold text-graphite-900 hover:bg-saffron-300"
            >
              <T en="Join the 10 FLTs" hi="10 FLT से जुड़ें" /> <ArrowRight className="h-4 w-4" />
            </Link>
          </section>
        )}
      </div>
    </div>
  );
}
