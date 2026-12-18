import type { Metadata } from "next";
import Link from "@/components/Link";
import { BookOpen, ArrowRight, Star, BookMarked, Video, Send } from "lucide-react";
import { getIcon } from "@/lib/icons";
import { getAllArticles } from "@/lib/articles";
import HomeQuiz from "@/components/HomeQuiz";
import HomeCarousel from "@/components/HomeCarousel";
import CourseCard from "@/components/CourseCard";
import FreeSampleTest from "@/components/FreeSampleTest";
import WhichOne from "@/components/final-month/WhichOne";
import HomeToppers from "@/components/HomeToppers";
import { getActiveBanners } from "@/lib/banners";
import { formatINR, getActivePackages, isListed, type ExamTab } from "@/lib/packages";
import { getPriceInfo } from "@/lib/pricing";
import { LOWER_COMPLETE_SLUG, examProducts, productHref } from "@/lib/catalog";
import { courseHeader } from "@/lib/course-display";
import QuickLinkMenu, { type QuickMenuItem } from "@/components/QuickLinkMenu";
import { EXAM_BADGES } from "@/components/ExamCatalog";
import LowerPcsHero from "@/components/LowerPcsHero";
import quiz from "@content/quiz.json";
import home from "@content/home.json";
import T from "@/components/T";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function Home() {
  const { hero, quickLinks, features, bookPreview, testimonials, finalCta } = home;

  // No login cookie is read here: the page is the same for everyone and is
  // served from cache. "Purchased" on the cards is filled in by the browser.
  const [banners, allPackages] = await Promise.all([getActiveBanners(), getActivePackages()]);
  const bannerById = new Map(allPackages.map((p) => [p.id, p]));
  const carouselItems = banners.flatMap((b) => {
    const slug = b.package_id ? bannerById.get(b.package_id)?.slug : null;
    const href = b.link_url ?? (slug ? `/courses/${slug}` : null);
    return href ? [{ ...b, href }] : [];
  });

  // Lower PCS + RO/ARO first (the main exam now), UKSSSC next, then the rest still on sale.
  const PINNED = ["lower-pcs-complete", "lower-pcs-crash-course", "lower-pcs-test-series", "uksssc-complete", "three-exam-complete"];
  const listed = allPackages.filter((p) => isListed(p));
  const featuredCourses = [
    ...PINNED.flatMap((slug) => listed.filter((p) => p.slug === slug)),
    ...listed.filter((p) => !PINNED.includes(p.slug ?? "")),
  ].slice(0, 8);
  const lowerComplete = listed.find((p) => p.slug === LOWER_COMPLETE_SLUG);

  // The "Choose a course" list on each exam card: that page's products, in store order.
  const menuFor = (tab: ExamTab): QuickMenuItem[] =>
    examProducts(allPackages, tab).map((p) => ({
      href: productHref(p),
      title: courseHeader(p).title,
      price: formatINR(getPriceInfo(p).amount),
    }));

  const showChooser = Date.now() <= new Date("2026-11-29T23:59:59+05:30").getTime();

  return (
    <div>
      {/* Course Carousel — DB-driven, editable without a redeploy */}
      <div className="web-only">
        <HomeCarousel banners={carouselItems} />
      </div>

      {/* Lower PCS + RO/ARO: the main product (schema-phase47). */}
      {lowerComplete && <LowerPcsHero pkg={lowerComplete} />}

      {/* Upper PCS last-week chooser: three choices instead of every product (hidden after the exam). */}
      {showChooser && (
        <div className="bg-graphite-950 px-4 pt-6 sm:pt-8">
          <div className="container-custom mx-auto">
            <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-graphite-300">
              <T en="Upper PCS Prelims · 29 November" hi="अपर PCS प्रीलिम्स · 29 नवंबर" />
            </p>
            <WhichOne packages={allPackages} />
          </div>
        </div>
      )}

      {/* Quick links — one per paid product, right under the carousel */}
      <nav aria-label="Products" className="border-b border-graphite-800 bg-graphite-950 px-4 py-6 sm:py-8">
        <div className="container-custom mx-auto grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {quickLinks.map((link) => {
            const Icon = getIcon(link.icon);
            const featured = "featured" in link && link.featured;
            const buy = "buy" in link ? link.buy : null;
            const labelHi = "labelHi" in link ? link.labelHi : null;
            const cover = "cover" in link ? link.cover : null;
            const buyLink = "buyLink" in link ? link.buyLink : buy ? `/checkout/${buy}` : null;
            const price = "price" in link ? link.price : null;
            const menu = "menu" in link ? menuFor(link.menu as ExamTab) : [];
            return (
              <div
                key={link.href}
                className={`relative flex flex-col rounded-xl border transition-colors hover:border-saffron-400/50 ${
                  featured ? "border-saffron-400/60 bg-saffron-400/5" : "border-graphite-800 bg-graphite-900"
                }`}
              >
                <Link href={link.href} className={`group flex flex-1 p-4 pb-3 ${cover ? "flex-col gap-3 sm:flex-row sm:items-start" : "flex-col"}`}>
                  {featured && (
                    <span className="absolute right-3 top-3 rounded-full bg-saffron-400 px-2 py-0.5 text-[10px] font-bold uppercase text-graphite-950">New</span>
                  )}
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small static cover, already sized
                    <img
                      src={cover}
                      alt={`${link.title} cover`}
                      width={50}
                      height={64}
                      loading="lazy"
                      decoding="async"
                      className="h-16 w-[50px] flex-shrink-0 rounded-md object-cover shadow-md shadow-black/30 ring-1 ring-black/10 transition-transform group-hover:-translate-y-0.5"
                    />
                  ) : (
                    <span className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-saffron-400/10 text-saffron-400 transition-colors group-hover:bg-saffron-400/20">
                      <Icon className="h-5 w-5" />
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className={`flex items-center gap-1 font-display text-sm font-semibold text-white ${cover ? "" : "sm:text-base"}`}>
                      {link.title}
                      <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-saffron-400 opacity-0 transition-opacity group-hover:opacity-100" />
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-graphite-300">
                      {labelHi ? <T en={link.label} hi={labelHi} /> : link.label}
                    </span>
                  </span>
                </Link>
                {buyLink && (
                  <Link
                    href={buyLink}
                    className={`web-only mx-3 flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-saffron-400 px-2 text-sm font-bold text-[#1c1917] hover:bg-saffron-300 sm:mx-4 ${
                      menu.length > 0 ? "mb-2" : "mb-4"
                    }`}
                  >
                    {price ? (
                      <>
                        <span className="sm:hidden"><T en="Buy" hi="खरीदें" /></span>
                        <span className="hidden sm:inline"><T en="Buy Now" hi="अभी खरीदें" /></span>
                        <span className="font-semibold opacity-80">· {price}</span>
                      </>
                    ) : (
                      <T en="Buy Now" hi="अभी खरीदें" />
                    )}
                  </Link>
                )}
                {menu.length > 0 && <QuickLinkMenu items={menu} primary={!buyLink} />}
              </div>
            );
          })}
        </div>
      </nav>

      <FreeSampleTest />

      {/* Course Cards */}
      <section className="bg-graphite-950 px-4 py-10 sm:py-16">
        <div className="container-custom mx-auto">
          <div className="mb-8 text-center">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl"><T en="Our Courses" hi="हमारे कोर्स" /></h2>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredCourses.map((pkg, i) => (
              // Phones show the first 4 (the rest are one tap away in "View All Courses").
              <div key={pkg.id} className={i >= 4 ? "hidden sm:contents" : "contents"}>
                <CourseCard pkg={pkg} badge={pkg.slug ? EXAM_BADGES[pkg.slug] : undefined} />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-lg border border-graphite-700 px-5 py-2.5 text-sm font-semibold text-graphite-200 hover:border-saffron-400 hover:text-saffron-300"
            >
              <T en="View All Courses" hi="सभी कोर्स देखें" /> <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* Our toppers, after the products (nothing shows until a result is out). */}
      <HomeToppers />

      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-graphite-950 via-graphite-900 to-graphite-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(245,147,7,0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(23,180,122,0.08),transparent_50%)]" />
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-xl text-white mb-4 sm:mb-6">
              {hero.headingLine1}{" "}
              <span className="text-saffron-400">{hero.headingLine2}</span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-graphite-300 mb-6 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
              {hero.subtitle}
            </p>
            {/* Book Editions — English & Hindi Side-by-Side */}
            {hero.bookEditions && hero.bookEditions.length > 0 && (
              <div className="w-full max-w-4xl mx-auto mb-12 hidden sm:grid sm:grid-cols-2 gap-4">
                {hero.bookEditions.map((edition, idx) => (
                  <Link
                    key={idx}
                    href={edition.buttonLink}
                    className="on-color group relative w-full inline-flex items-center justify-center gap-2 px-6 py-5 text-lg sm:text-xl font-bold text-white rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden"
                    style={{
                      background: edition.languageCode === 'en' 
                        ? "linear-gradient(135deg, #f59307 0%, #e67e22 50%, #d35400 100%)"
                        : "linear-gradient(135deg, #0b9163 0%, #097452 50%, #0b5c42 100%)",
                      boxShadow: edition.languageCode === 'en'
                        ? "0 10px 40px rgba(245, 147, 7, 0.4)"
                        : "0 10px 40px rgba(11, 145, 99, 0.35)"
                    }}
                  >
                    {/* Animated background shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-700" />
                    
                    {/* Button content */}
                    <div className="relative z-10 flex items-center justify-center gap-2">
                      <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
                      <span className="text-sm sm:text-base">{edition.buttonText}</span>
                      <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                    </div>

                    {/* Pulse border animation */}
                    <div className="absolute inset-0 rounded-2xl border-2 border-white/40 group-hover:border-white/60 transition-colors" />
                  </Link>
                ))}
              </div>
            )}

            {/* Fallback: Single button if bookEditions not defined */}
            {(!hero.bookEditions || hero.bookEditions.length === 0) && (
              <div className="w-full max-w-3xl mx-auto mb-16">
                <Link
                  href={hero.primaryButtonLink}
                  className="on-color group relative w-full inline-flex items-center justify-center gap-3 px-8 py-6 text-2xl font-bold text-white rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl overflow-hidden"
                  style={{
                    background: "linear-gradient(135deg, #f59307 0%, #e67e22 50%, #d35400 100%)",
                    boxShadow: "0 10px 40px rgba(245, 147, 7, 0.4)"
                  }}
                >
                  {/* Animated background shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 group-hover:translate-x-full transition-transform duration-700" />
                  
                  {/* Button content */}
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    <BookOpen className="w-7 h-7" />
                    <span>{hero.primaryButtonText}</span>
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </div>

                  {/* Pulse border animation */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-white/40 group-hover:border-white/60 transition-colors" />
                </Link>

                <p className="text-center text-white/80 text-sm mt-4 font-medium">
                  ₹499 • Complete Uttarakhand prep for all exams
                </p>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Daily Quiz Widget — Test Yourself (moved above features) */}
      <section className="section-padding bg-gradient-to-br from-graphite-900 via-graphite-800 to-graphite-950">
        <div className="container-custom">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="heading-lg text-white mb-3">
              {quiz.heading.split("—")[0]}
              <span className="text-saffron-400">
                {quiz.heading.includes("—") ? "— " + quiz.heading.split("—")[1] : ""}
              </span>
            </h2>
            <p className="text-graphite-300 text-lg max-w-2xl mx-auto">{quiz.subheading}</p>
          </div>
          <HomeQuiz />
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding bg-ivory-50">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-14">
            <h2 className="heading-lg text-graphite-900 mb-4">
              {features.headingLine1}{" "}
              <span className="text-jade-600">{features.headingLine2}</span>
            </h2>
            <p className="text-graphite-600 text-base sm:text-lg max-w-2xl mx-auto">
              {features.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8">
            {features.items.map((feature) => {
              const Icon = getIcon(feature.icon);
              return (
                <div
                  key={feature.title}
                  className="card p-4 sm:p-8 bg-white border border-graphite-100 hover:border-saffron-200 group"
                >
                  <div className="w-10 h-10 sm:w-14 sm:h-14 rounded-xl bg-saffron-50 flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-saffron-100 transition-colors">
                    <Icon className="w-5 h-5 sm:w-7 sm:h-7 text-saffron-600" />
                  </div>
                  <h3 className="text-sm sm:text-xl font-display font-semibold text-graphite-900 sm:mb-3">
                    {feature.title}
                  </h3>
                  <p className="hidden sm:block text-graphite-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Book Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            {/* Left - Book Details */}
            <div>
              <span className="inline-block bg-jade-50 text-jade-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                {bookPreview.badge}
              </span>
              <h2 className="heading-lg text-graphite-900 mb-6">
                {bookPreview.headingLine1}{" "}
                <span className="text-saffron-500">{bookPreview.headingLine2}</span>
              </h2>
              <p className="text-graphite-600 text-base sm:text-lg mb-6 sm:mb-8 leading-relaxed">
                {bookPreview.description}
              </p>
              <div className="mb-8 hidden sm:block">
                <h4 className="font-display font-semibold text-graphite-800 mb-4">
                  {bookPreview.tocHeading}
                </h4>
                <ul className="space-y-2">
                  {bookPreview.chapters.map((chapter, i) => (
                    <li
                      key={chapter}
                      className="flex items-center gap-3 text-graphite-700"
                    >
                      <span className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                        {i + 1}
                      </span>
                      {chapter}
                    </li>
                  ))}
                </ul>
                <p className="text-sm text-graphite-500 mt-3 ml-9">
                  {bookPreview.moreChaptersNote}
                </p>
              </div>
              <Link href="/buy-book" className="btn-primary inline-flex items-center gap-2">
                {bookPreview.buttonText}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Right - Book Cover */}
            <div className="hidden sm:flex justify-center lg:justify-end">
              <div className="relative w-72 h-96 md:w-80 md:h-[28rem] rounded-2xl overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-br from-saffron-500 via-saffron-600 to-graphite-900" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mb-4">
                    <BookOpen className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white mb-2">
                    {bookPreview.coverTitle}
                  </h3>
                  <p className="text-white/80 text-sm mb-4">
                    {bookPreview.coverSubtitle}
                  </p>
                  <div className="w-16 h-0.5 bg-white/30 mb-4" />
                  <p className="text-white/60 text-xs">{bookPreview.coverFooter}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="section-padding bg-white border-t border-graphite-100">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-14">
            <h2 className="heading-lg text-graphite-900 mb-4">
              Latest{" "}
              <span className="text-saffron-500">Articles</span>
            </h2>
            <p className="text-graphite-600 text-base sm:text-lg max-w-2xl mx-auto">
              Free, in-depth preparation guides written from real exam experience — strategy, answer writing, book lists, and more.
            </p>
          </div>
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:overflow-visible md:gap-8 md:grid-cols-2 lg:grid-cols-3">
            {getAllArticles().slice(0, 3).map((article) => (
              <Link
                key={article.slug}
                href={`/articles/${article.slug}`}
                className="card w-[85%] flex-shrink-0 snap-start md:w-auto bg-white p-5 sm:p-6 border border-graphite-100 hover:border-saffron-200 hover:shadow-lg transition-all group"
              >
                <span className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 bg-saffron-100 text-saffron-700">
                  {article.category}
                </span>
                <h3 className="text-lg font-display font-semibold text-graphite-900 mb-3 group-hover:text-saffron-600 transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-graphite-600 text-sm leading-relaxed mb-4 line-clamp-3">
                  {article.meta_description}
                </p>
                <span className="text-saffron-500 text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read Article <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/articles" className="btn-outline inline-flex items-center gap-2">
              View All Articles <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-graphite-50">
        <div className="container-custom">
          <div className="text-center mb-8 sm:mb-14">
            <h2 className="heading-lg text-graphite-900 mb-4">
              {testimonials.headingLine1}{" "}
              <span className="text-jade-600">{testimonials.headingLine2}</span>
            </h2>
            <p className="text-graphite-600 text-base sm:text-lg max-w-2xl mx-auto">
              {testimonials.subtitle}
            </p>
          </div>
          <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:overflow-visible md:gap-8 md:grid-cols-3">
            {testimonials.items.map((testimonial) => (
              <div
                key={testimonial.name}
                className="card w-[85%] flex-shrink-0 snap-start md:w-auto p-5 sm:p-8 bg-white border border-graphite-100"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 text-saffron-400 fill-saffron-400"
                    />
                  ))}
                </div>
                <p className="text-graphite-700 leading-relaxed mb-4 sm:mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="border-t border-graphite-100 pt-4">
                  <p className="font-display font-semibold text-graphite-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-graphite-500">{testimonial.exam}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding bg-gradient-to-br from-jade-700 via-jade-600 to-jade-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.05),transparent_70%)]" />
        <div className="container-custom relative z-10 text-center">
          <h2 className="heading-lg text-white mb-6">{finalCta.heading}</h2>
          <p className="text-jade-100 text-base sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-10 leading-relaxed">
            {finalCta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={finalCta.telegramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2 text-lg"
            >
              <Send className="w-5 h-5" />
              {finalCta.telegramText}
            </a>
            <a
              href={finalCta.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 text-lg bg-white text-graphite-900 font-semibold px-6 py-3 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg hover:bg-graphite-50"
            >
              <Video className="w-5 h-5 text-danger-600" />
              {finalCta.youtubeText}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
