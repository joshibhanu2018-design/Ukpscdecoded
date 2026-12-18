# Handoff — state of UKPSC Decoded (10 Dec 2026)

Written at the end of the cloud Claude Code sessions, so work can continue in
the owner's local terminal. Keep this file current: add to "Done" and trim
"Open" as things land.

## PYQ Test Series, revised split (18 Dec 2026 evening, branch `claude/project-thread-wds13z`)
- Bhanu: ALL Upper PCS + Lower PCS papers free (9 tests: Upper 2021/2024/2025 GS + GAT, GAT re-exam 2025, Lower 2021/2024); every other UKPSC paper goes into the Rs 599 series THEME-WISE ("more questions in the PYQ test series").
- `supabase/schema-phase66-pyq-free-upper-lower.sql`: renames the 23 non-free slots (no deletes) into 17 UKPSC theme tests (UK GK 1-3, History 1-2, Polity 1-2, Geography 1-2, Science 1-2, Computer, Economy & Environment, Current Affairs, Reasoning & Maths 1-2, General Hindi) + 6 UKSSSC theme slots, reorders, updates product text. Touches only empty tests.
- `supabase/schema-phase67-pyq-theme-tests.sql`: fills the 17 UKPSC theme tests from the 1,543 questions of RO/ARO 2023 pre+mains, RO/ARO Accounts 2021+2024, SEC RO 2024 pre+mains, AG Office 2021+2024, HC ARO 2025 (by `questions.subject`, fixed md5 order, equal parts, 0.8 min/question).
- Run order (Supabase SQL Editor): phase 66 → question files 01-09 (free papers) → 10-18 (theme questions, insert only) → phase 67 → merge. The question files are NOT in git (laptop `Downloads\ukpsc-pyq\sql-v2\`, project files `pyq/sql-v2/`).
- Still open: the 6 UKSSSC theme slots (from UKSSSC-PYQ questions + the ExamPillar book, retyped), 119 figure questions as images, Upper PCS 2026 when the official key is out.

## PYQ tab + UKPSC PYQ Test Series (18 Dec 2026, branch `claude/project-thread-wds13z`)
- Bhanu: every official UKPSC paper from 2024 onwards + Lower PCS 2021 FREE as online tests; older UKPSC + UKSSSC PYQs theme-wise in a paid series, Rs 599, 1 year (validity_days 365), online only.
- `supabase/schema-phase65-pyq-test-series.sql`: package `pyq-test-series` (Solo Packs) + 32 empty tests (12 free `PYQ Free: ...`, 6 `PYQ Paper: ...`, 14 `PYQ Theme: ...`). Empty tests show "Coming soon".
- New "PYQ" top menu; `/ukpsc-previous-year-papers` now lists every official paper + key link (`src/lib/pyqPapers.ts`) and points to the free tests.
- Question data: built on the laptop from the official PDFs in `Downloads\ukpsc-pyq` (JSON in `ukpsc-pyq\json\`), loaded with separate SQL that fills only empty tests. Upper PCS 2026 joins the free set when UKPSC publishes its key.

## Upper PCS 2026 question paper page + our Series B key (18 Dec 2026, branch `claude/project-thread-wds13z`)
- New page `/ukpsc-upper-pcs-2026-question-paper`: all 150 GS Paper I (Series B) questions, our answer, explanation, "From our material" badges (at least 56 of 150; UK part 39 of 54) and "Provisional" flags (29 answers).
- The paper is NOT in the repo (public repo, no question data). It lives in Supabase `app_settings` under key `paper:upper-pcs-2026` (read by `src/lib/pastPaper.ts`). The page shows 404 until that row exists. SQL to add/replace it: project files `paper-analysis-2026/website/load-upper-pcs-2026-paper.sql` (Supabase SQL Editor → paste → Run).
- `content/answerKey.json`: Upper PCS score calculator now published with our Series B key. 7 answers (Q36, 38, 99, 106, 107, 110, 146) follow a second published key, as Bhanu chose 18 Dec.
- When UKPSC publishes its official key: update set B in answerKey.json and the `a`/`w` fields in the app_settings JSON, set `keyStatus` to "official ...".
## Home page reordered for buyers (18 Dec 2026, branch `claude/project-thread-gc1n55`)
- New order: H1 + "Choose your exam" tiles (Lower PCS & RO/ARO, TRI, UKSSSC, Upper PCS 2027,
  Solo Packs, books) → Lower PCS + RO/ARO banner → 3-fact trust strip (Rank 9, Hindi + English,
  Razorpay) → "Main courses, one per exam" (4 cards: lower-pcs-complete, uksssc-complete,
  three-exam-complete, complete-prelims-pack) → toppers → "Try it free" (free mock + Daily 5
  side by side) → banner carousel → book → reviews → articles → final CTA.
- Removed: the second hero (heading moved to the top; book buttons duplicated the tiles) and
  the six generic "Why choose us" boxes (`features` in content/home.json is now unused).
- Phones: book tiles and tile icons hidden in the chooser (the book section below sells it).
- Heights: desktop 1366 px ~9,000 → ~6,800 px; phone ~10,150 → ~8,900 px.
- The carousel slides in Admin → Banners still advertise Upper PCS 2026 products; new
  Lower PCS / UKSSSC / TRI banner images would make it useful again.

## Mobile design for buyers (18 Dec 2026, branch `claude/project-thread-gc1n55`)
- Login page reached from a Buy Now button (`/student/login?next=/checkout/<slug>`) now shows
  "You are buying: <course> <price>" with steps "1. Log in → 2. Pay & start" and a link back
  to the course. On phones the login box sits near the top instead of mid-screen.
- Home page on phones: about 17,700 px → 10,200 px tall. Phones show the first 4 "Our Courses"
  cards (rest via View All Courses), hide the two big book buttons in the second hero (the
  book tiles above already have Buy), hide the book table of contents and the gradient cover,
  show "Why choose us" as a compact 2-column grid without descriptions, and show articles and
  testimonials as swipe rows. Desktop layout unchanged. `.section-padding` is py-10 on phones.
- Footer: two columns on phones, taller link rows for thumbs. 11px labels on course cards,
  course hero, checkout, buy-book and UKSSSC pages are now 12px.
- Data, not code: the home carousel's first two slides (Final Revision Test Series,
  Rank Challenge) were still active after the 29 Nov exam; switch them off in Admin → Banners.
## AI-answer visibility (18 Dec 2026, branch `claude/project-thread-79yo6y`)
- New `/ukpsc-faq` page (`src/app/ukpsc-faq/page.tsx`): 18 short Hindi + English answers
  (FAQPage JSON-LD) plus a live course/price table (ItemList JSON-LD). Prices come from the
  packages table (revalidate 1 h); exam dates from `src/lib/examInfo.ts`, past exams drop out.
- `public/llms.txt` rewritten (UKSSSC, TRI, Upper PCS 2027, FLT, validity; points to /ukpsc-faq).
- Organization JSON-LD in `layout.tsx`: factual description, alternateName, slogan, knowsAbout.
- Course JSON-LD shows SoldOut when a course's sale has ended. Sitemap lists /ukpsc-faq.
- Owner's off-site steps (Bing URL submission, one bio everywhere, Quora/Reddit, monthly AI
  check): project file `seo/ai-answers-checklist.md`.
- SQL phase 64 (already run 18 Dec): package descriptions now say TRI 25 Apr 2027 and RO/ARO
  30 May 2027 (tentative), matching examInfo.ts.

## Lower PCS answer key page + exam-week guide (18 Dec 2026, branch `claude/project-thread-wds13z`)
- New page /ukpsc-lower-pcs-answer-key-2026 (ExamGuide layout + the answer key tool, FAQ data). Until the key is filled it collects WhatsApp numbers: Admin → Mock Registrations, source "answer-key", page "/ukpsc-lower-pcs-answer-key-2026".
- **Exam evening (27 Dec):** fill content/answerKeyLowerPcs.json (one A/B/C/D string per booklet set, X = ignore), check questions/sets/marks against the real paper, set "published": true, update `updated` on the page, merge.
- AnswerKeyTool takes `page` and `leadKey` props (each exam keeps its own sign-up memory); ExamGuide takes a `top` block. Menu → More has Lower PCS and Upper PCS answer keys.
- /ukpsc-lower-pcs-2026: exam-day section (admit card, booklet set) linking to the key page; shorter title/description; updated 18 Dec. Sitemap lists the key page.

## SEO audit fixes: share previews, course snippets (18 Dec 2026, branch `claude/project-thread-wds13z`)
- Audit (live pages + code): Claude Doc "SEO audit: ukpscdecoded.in (18 Dec 2026)", https://claude.ai/artifact/3szGeYriUwmSofXDn8Szwh.
- Root layout no longer fixes og:url/og:title/description: before, every page without its own `openGraph` (e.g. /lower-pcs, /uksssc, /courses/*) shared as the home page. Apps now fall back to the page's own title/description.
- Pages that set their own `openGraph` now list `OG_IMAGE` (src/lib/seo.ts): overriding openGraph drops the inherited share picture. Do the same on any new page with `openGraph`.
- /courses/[slug] description = `snippet(pkg.description)` (first line, max ~155 chars) instead of the raw multi-line product text.
- Sitemap adds /lower-pcs/full-length-tests.
- Open (content, Bhanu to OK): Lower PCS answer key page live before 27 Dec, exam-week update of /ukpsc-lower-pcs-2026, shorter titles/descriptions, refresh or retire the July 2025 articles.

## Lesson thumbnails + "Notes ready" card (14 Dec 2026, branch `claude/project-thread-luhizx`)
- 78 branded 1280x720 thumbnails (Crash Course 1-50, CSAT 1-12, TRI 1-5, UKSSSC Hindi 1-5 +
  orientation + PYQ, Lower PCS orientation / Land Revenue / Computer, UK Special 1) are on the
  laptop in `test series questions\crash-course\bunny-thumbnails\` (with HOW-TO-UPLOAD.txt).
  Bhanu uploads each in Bunny (video -> thumbnail -> upload). The site already reads the custom
  Bunny thumbnail (BUNNY_STREAM_CDN_HOST + BUNNY_STREAM_API_KEY are set; 10-minute cache).
- Lesson list: lessons with notes but no video now show a "Notes ready" tile (`NotesThumb`) in the
  thumbnail slot; thumbnails are bigger (w-24 / sm:w-36). Course outline badge says
  "Notes available · video soon" for those lessons.

## Vercel request cut + security audit (13 Dec 2026, branch `claude/project-thread-2a1wt9`)
- Cause of 1.3M CDN requests/month: NOT an attack. ~96% of requests had no bot name; only ~4% were
  named bots (Meta crawlers ~46k). Every page view prefetched ~45 menu/footer links (public pages
  became static in PR #118, and next/link prefetches static pages fully). `/terms`, `/privacy`,
  `/delete-account` each got ~13-15k requests in 3 weeks.
- Fix: `src/components/Link.tsx` wraps next/link with `prefetch={false}` by default; all 65 files now
  import `@/components/Link`. Use `prefetch` on a single link only if needed.
- `next.config.ts` headers(): icons, logos, manifest cached (1 day browser, 7 days edge). sw.js untouched.
- Book orders: `/api/log-book-order` writes PAYMENT_RECEIVED only after Razorpay confirms a captured
  ₹499 book payment; otherwise UNVERIFIED_PAYMENT_CLAIM. Browser backup path writes
  PAYMENT_RECEIVED_CHECK_RAZORPAY. Ship books only for PAYMENT_RECEIVED rows.
- Removed unused public endpoints: `/api/verify-book-payment`, `/api/submit-order`, `/api/course-inquiry`.
- `supabase/schema-phase59-lock-public-views.sql` (run any time): the views `active_enrollments`
  (buyers' names/emails), `telegram_unused_questions` (questions + answers) and
  `test_performance_summary` were readable with the public anon key. Server use is unchanged.
- Checked OK: course payment price comes from DB, Razorpay signature + webhook HMAC, order idempotency,
  OTP rate limits and 5-attempt limit, admin routes use requireAdmin, attempts check ownership,
  e-book links signed, storage buckets private, no secrets in the repo.

## UKSSSC Group C tab + two courses (13 Dec 2026, branch `claude/project-thread-uk5vwz`)
- New exam tab `uksssc` (ExamTab, EXAM_PAGES, Navbar menu "UKSSSC" with "About the UKSSSC exam" + courses, footer, sitemap).
  Page `/uksssc` (src/app/uksssc/page.tsx): PYQ findings box, products, exam details (`UKSSSC_INFO`, anchor `#about`).
  `ExamInfo.note` overrides the UKPSC calendar line under the details box.
- `schema-phase58-uksssc-courses.sql` (run once; PR #152 merged first, then revised in a 2nd PR): `uksssc-test-series` ₹899 (uksssc-tests; old text: + uttarakhand-intensive
  + lower-pcs-csat-tests + current-affairs-intensive) and `uksssc-complete` ₹1,899 (test series + uttarakhand-crash-course
  + national-crash-course + lower-pcs-csat-classes + ca-2026-videos + lower-pcs-special-videos + uksssc-hindi-classes),
  both valid till 30 June 2027. Revised 13 Dec (owner's list) BEFORE it was ever run: the Test Series includes only
  `uksssc-tests`, which holds all 68 tests: 34 new placeholders (10 full mocks, 10 PYQ papers, 8 GS tests, 6 Hindi
  sectionals) + 34 existing tests linked by id (Uttarakhand 16, CSAT Sectionals 1-8/11/12, CA 8). 5 placeholder
  lessons in `uksssc-hindi-classes` (section "General Hindi"). Question SQL for the new tests: project files
  `uksssc/tests/` (not in git): `00-run-all.sql` = 01 GS Tests 1-8 (bank picks, no Hard, none from the 34 linked tests),
  02 350 General Hindi PYQs (ids UKSSSC-HIN-0001..0350, Hindi in both columns), 03 Hindi Sectionals 1-6 (25 each),
  04 Full Mocks 1-10 (40 UK by chapter + 30 GS + 7 reasoning + 3 maths + 20 Hindi). Each fills only empty tests.
  Run order: phase 58 → merge → 00-run-all.sql. Builder `uksssc/tests/source/build_tests.py` (data hm1-4.py, lok_extra.py).
  PYQ Papers 1-10: `05-pyq-papers.sql` (909 past-paper questions retyped from the bought PDF, our own
  explanations, ids UKSSSC-PYQ-<code>-nnn; figure/garbled/doubtful questions left out; 14 answers differ from the
  book key, flagged in `answers-to-check-pyq.md`). Papers: Graduate 2025, Inter 2025, Excise Sipahi 2024, VPDO Dec 2023,
  VPDO Jul 2023, Patwari 2023, VPDO 4 & 5 Dec 2021, Junior Assistant Oct 2021, Secretariat Guard 2021. Run after
  00-run-all.sql; fills only the 10 empty PYQ tests. Builder `source/build_pyq.py` (data `source/pyq_*.py`).
- Phase 60 (`schema-phase60-uk-special-and-uksssc-free.sql`): package `uk-special-videos` "Uttarakhand Special Classes"
  (unlisted, SECTION_SUBSETS source lower-pcs-crash-course, section "Uttarakhand Special Classes", metadata.included_with
  crash-course / uttarakhand-crash-course / lower-pcs-crash-course / uttarakhand-gk-pack / complete-prelims-pack /
  uksssc-complete). Placeholder "UK Special Class 1: Kumaon ke British Commissioners". Future UK specials: add a lesson to
  the Lower PCS Crash Course with that section. Also 2 free placeholders (UKSSSC orientation, PYQ analysis) in
  uksssc-hindi-classes, section "Start here (free)". Run SQL, then merge.
- Phase 61 (`schema-phase61-hindi-for-all-courses.sql`): unlisted `general-hindi-classes` (SECTION_SUBSETS source
  uksssc-hindi-classes, section "General Hindi") and `general-hindi-tests` (the 6 UKSSSC Hindi Sectionals), both
  metadata.included_with crash-course / complete-prelims-pack / premium + basic test series / prelims-mentorship /
  lower-pcs-crash-course / lower-pcs-test-series / lower-pcs-flt / lower-pcs-complete / three-exam-complete. Hindi
  videos are still uploaded once, to the UKSSSC lessons. Run SQL, then merge.
- Phase 62 (`schema-phase62-general-hindi-pack.sql`, already run by Claude 14 Dec): Hindi no longer free with every
  course. general-hindi-classes -> lower-pcs-complete, three-exam-complete; general-hindi-tests -> also
  lower-pcs-test-series. New listed combo `general-hindi-pack` "General Hindi Pack" Rs 399 (individual tab) = both.
- Admin → Lessons (14 Dec): the "Add N notes-only lessons" button now shows only for the Crash Course (it had added 50
  empty "Video N" rows to General Hindi Classes), and courses that only show another course's lessons
  (SECTION_SUBSETS, e.g. General Hindi Classes, Uttarakhand Special Classes) say where to upload and hide folder upload.
- /uksssc redesign (14 Dec): bilingual (T + language switch on the page), sticky in-page menu (Courses, 68 Tests, Free
  videos, Exam pattern, FAQ), own buy cards for Complete / Test Series + Hindi Pack line. Test tabs: PYQ Papers, GS Tests,
  Hindi Tests (subjects PYQ / GS / General Hindi). UKSSSC course pages show only their own demo videos and lesson
  outlines (no Upper PCS calendar or orientation). Home: UKSSSC quick link + uksssc-complete pinned. Phase 63 (run):
  "UKSSSC Hindi Sectional N" renamed "UKSSSC Hindi Test N".
- Plan: https://claude.ai/artifact/R8bzLUieuMYfxsmqGkrLtE · PYQ analysis files: project files `uksssc/`.
- Hindi classes 1-5 (slides + Hindi notes, built from UKSSSC Hindi PYQs; owner records them): project files
  `uksssc/hindi-classes/` (builder `source/build.py N`, data `source/cN.py`). Upload: Admin → Lessons → Upload many PDFs,
  pick `upload/` — folders `uksssc-hindi-0N` match "UKSSSC Hindi Class N" (`guessLesson` in upload.ts); files are
  `slides-hi.pdf` + `notes-hi.pdf`. Doubtful printed answers listed in `answers-to-check-all.md`.

## ₹799 old-student upgrade: Lower PCS 10 FLT + CSAT tests (13 Dec 2026, branch `claude/project-thread-bmrzzl`)
- `schema-phase57-old-student-flt-csat-upgrade.sql`: unlisted combo `lower-pcs-flt-csat-upgrade` = `lower-pcs-flt` + `lower-pcs-csat-tests`,
  base ₹1,048, `returning_price` 799 for owners of ANY paid package (`returning_excludes` = []), valid till 30 June 2027.
- New `metadata.buyers_only` (lib/returningPrice.ts): checkout page and create-order refuse anyone without a paid purchase.
  `metadata.buyer_price_label` sets the line under the price at checkout.
- My Courses shows the offer at the top for old students who own neither the FLTs nor the CSAT tests (`UPGRADE_OFFERS` in test-platform/page.tsx).
- Run order: phase 57 SQL, then merge. Direct link to share: /checkout/lower-pcs-flt-csat-upgrade.

## TRI Add-on special classes 1-5 (11 Dec 2026, branch `claude/project-thread-v9db2z`)
- `schema-phase56-tri-special-classes.sql`: the 4 phase-47 placeholders in `tri-addon-videos` become "TRI Class 1-4"
  (Urbanization I, Urbanization II, Indian Agriculture, Statistics & Graphs); adds "TRI Class 5: Sports" (sort 50).
  No videos yet: students see "Notes ready · video coming soon" once PDFs are uploaded.
- Content (not in git, project files `tri-addon/`): master notes `classes/tri-0N.md` (same fact format as the crash
  course, every fact cited), PDFs `rendered/tri-0N/{slides,notes-en,notes-hi,script-hinglish}.pdf`, renderer `source/`.
- Upload: Admin → Lessons → Upload many PDFs at once, pick folder `rendered`; `upload.ts` now matches folders
  `tri-0N` to lessons titled "TRI Class N". Environment (2 videos) stays the Crash Course V43-44 copies.

## TRI exam guide page (11 Dec 2026, branch `claude/project-thread-0t8keu`)
- No SQL. New static guide `/ukpsc-tri` (Hindi + English, FAQ JSON-LD, like `/ukpsc-ro-aro`): pattern, Paper II
  unit-wise marks (15 units: 135 national + 55 Uttarakhand + 10 statistics = 200, owner's 2026 syllabus text),
  eligibility, pay, overlap with Lower PCS / RO/ARO, links to `/tri` (TRI Add-on, 3 TRI mocks, 3-Exam Complete).
- Unit table lives in `TRI_PAPER2_UNITS` (`src/lib/examInfo.ts`) and also shows on `/tri`. Linked from footer,
  sitemap, `/tri` intro and the other guides. Update when UKPSC publishes the TRI advertisement (posts, fee, dates).

## TRI Full Length Tests 1-3 + live rank lists (11 Dec 2026, branch `claude/project-thread-lkneuz`)
- The 3 TRI placeholder tests (phase 47) are filled: 200 GS questions each, 180 min, 1/4 negative, on the 2023 TRI GS paper
  weightage (CA 20, Science & Environment 20, Urbanization 20, History 15, Constitution & Polity/Economy 25, Geography 15,
  Agriculture 10, Sports 10, UK admin/land revenue 15, UK history/culture/geography/resources 10 each, Statistics/DI 10).
  172 bank questions per test (none from the Lower PCS 10 FLTs or the free mocks), 28 new (urbanization, agriculture, sports,
  statistics/DI with made-up data). Ids `TRI-FLT<N>-Q001..Q200`; answers balanced 50/50/50/50.
- Question SQL (NOT in git): project files `tri-flt/flt-1..3/upload.sql`, plus questions.csv and answer-key.md.
- `schema-phase55-tri-flt-ranks.sql`: renames to "TRI Full Length Test 1-3", `live_series = 'tri-flt'`, open now till
  30 June 2027, rank list like the Lower PCS FLTs (first attempt ranked); package wording "Full Length Tests".
- Code: `liveMock.ts` `TRI_FLT_SERIES` / `FLT_LIKE_SERIES`; LiveTest has `fltPage`, `fltName`, `fltPackages`; /tri shows a
  rank-list box (revalidates every 5 min). Run order: 3 upload.sql files, phase 55, then merge.

## TRI and RO/ARO exam details + new dates (10 Dec 2026, branch `claude/project-thread-t15yjf`)
- No SQL. Owner-given exam info (revised UKPSC calendar, tentative): TRI 25 Apr 2027; RO/ARO prelims 30 May 2027,
  RO/ARO Accounts prelims 6 Jun 2027. All in `src/lib/examInfo.ts` (dates + the text); change dates there.
- `src/components/ExamDetails.tsx` shows highlights, eligibility, pattern table, syllabus: TRI under the products on
  `/tri` (`#tri-exam`), RO/ARO on `/lower-pcs` above the TRI link (`#ro-aro-exam`). English only (owner's text).
- `/ukpsc-ro-aro` guide: new date, mains, skill test, pay, eligibility. Old "15 Jan" TRI / "April" RO/ARO dates replaced
  everywhere (catalog, home.json, hero, lower-pcs). Stale "valid till 30 April 2027" / revision "15 Jan" texts now say
  30 June 2027 (phase 49d already set that); login minimum now 30 June 2027 (`auth-utils.ts`).
- Telegram (`telegramMcq.ts`): Lower PCS + TRI till 27 Dec, TRI + RO/ARO till 25 Apr, RO/ARO till 30 May
  (Accounts countdown to 6 Jun), then no countdown.

## Lower PCS 10 FLT: one a day + live rank lists (10 Dec 2026, branch `claude/project-thread-5btwfk`)
- **SQL:** `supabase/schema-phase54-lower-pcs-flt-daily-ranks.sql` (run BEFORE merging). Sets `live_series = 'lower-flt'`
  on Lower PCS FLT 1-10: FLT 1 opens 10 Dec 8 am IST, one more daily, FLT 10 on 19 Dec; open till 30 June 2027
  (`rank_until`), result straight away (`result_at` null). A test someone already attempted keeps an opening time
  before that attempt (never re-locked). Also rewrites the `lower-pcs-flt` description/FAQ. Move a date: edit and re-run.
- Ranking (owner's choice, 10 Dec): every student's FIRST attempt at any time is ranked; rank shows after submitting and
  changes as more students take the test; retests are practice. Code reuses `src/lib/liveMock.ts` (FLT_SERIES).
- New public page `/lower-pcs/full-length-tests`: timetable, ranked count + top score per test, top 10 of the latest
  test, buy box (DB price). Rank lists at `/mahasangram/<testId>/ranks` (back link goes to the FLT page for FLTs).
  Course page in My Courses shows a "Rank list" button on taken FLTs and a timetable link; `/lower-pcs` has a link box.
- Telegram image + caption: project files `promo/flt-launch/`.

## Video 42 / 49 duplicates, live check 9 Dec (10 Dec 2026, branch `claude/project-thread-khk8i1`)
- Live check (9 Dec night): every Crash Course + Lower PCS lesson has notes + slides; all tests filled except TRI
  Pattern Mock 1-3; Upper 2027 Test Series has only CSAT 1-6. Videos 38, 39, 43-46, 48, 50 have no video yet.
- `supabase/schema-phase53-merge-duplicate-videos-with-slides.sql` = phase 47i plus slides: Video 49 got a new video
  row next to its notes row; Video 42's video rows were hidden by mistake. Owner presses Show on the Video 42
  "Defence Budget" row, then runs phase 53 (keeps the video row, moves notes + slides onto it, hides the notes row,
  repoints Lower PCS / TRI copies and gives them the video).

## Upper PCS keeps only CSAT 1-6; CSAT class folders auto-match (9 Dec 2026, branch `claude/project-thread-khk8i1`)
- **SQL:** `supabase/schema-phase52-upper-csat-only-six-tests.sql` (owner's decision): takes the 12 CSAT Sectional
  tests out of `premium-test-series` (Upper PCS 2027 Test Series, and so Upper 2027 Complete), keeps CSAT 1-6
  (100 Q), fixes total_tests, highlight and card tagline. Removes link rows only (package_tests); the sectionals
  stay in the Lower PCS products. Undoes part 6 of phase 49.
- Folder upload: a folder like `c7-mathops-venn` now matches the lesson "C7 …".
- 9 Dec: CSAT Sectional 6-12 and Lower PCS FLT 3-10 filled (owner ran run-all-1..3.sql from `lower-pcs-build/tests`).
  TRI Pattern Mock 1-3 still empty.

## Lesson slides + upload many PDFs at once (9 Dec 2026, branch `claude/project-thread-khk8i1`)
- **SQL:** `supabase/schema-phase51-lesson-slides.sql` (run BEFORE merging): adds `lessons.slides_en_path` /
  `slides_hi_path` (same private bucket `lesson-notes`) and fills copies (`source_lesson_id`, e.g. Lower PCS Crash
  Course) that have no notes with their source lesson's notes.
- **Admin → Lessons:** four buttons per lesson (Notes EN/HI, Slides EN/HI) and an "Upload many PDFs at once" box:
  pick a folder (e.g. laptop `content-output\crash-course`); `video-NN\notes-en.pdf`, `notes-hi.pdf`, `slides-en.pdf`,
  `slides-hi.pdf` or `slides.pdf` (bilingual crash-course slides → English slides slot) match "Video NN"; other
  folders match a lesson whose title has all the folder's words (`v2-land-revenue` → "Land Revenue…"); every row
  can be changed before Upload. Teacher copies skipped. Existing PDFs kept unless "Replace" is ticked.
  Matching helpers: `src/app/test-platform/admin/lessons/upload.ts`.
- A PDF saved on a lesson now also goes to its copies (unless the copy has its own), and a replaced file is
  deleted only when no lesson links to it any more (before, replacing could break a copy's link).
- **Students:** lesson page shows "Notes (PDF)" and "Slides (PDF)" buttons (one slides file alone = "Download");
  `/api/lessons/[id]/notes?lang=en&kind=slides`, stamped like notes. Course outline says "Notes + slides".
- **What is live check:** `supabase/report-content-inventory.sql` (read only) lists every lesson's video / EN / HI
  notes and every product's tests with question counts.
- Inventory of built content vs site and the plan: Claude Doc "Course notes, slides and tests on the website".

## Lower PCS CSAT Sectional 5 figures (6 Dec 2026, branch `csat5-figures`)
- **What:** 64 PNG figures for "Lower PCS CSAT Sectional 5: Non-Verbal Reasoning" (counting figures, dice and nets,
  mirror/water images, paper folding, figure series, odd figure out), in `public/practice-figures/csat5/`. Questions show
  them with a line `[[img:/practice-figures/csat5/qNN.png]]` (and `qNN-options.png` for picture options), the same
  mechanism as the free mock (`QuestionText.tsx`). No code change.
- **Order:** merge this PR first (so the pictures are live), then run the test's SQL in the Supabase SQL Editor.
  The SQL and question data stay in git-ignored `lower-pcs-build/tests/csat-5/` (`upload.sql`, INSERTs only, test id
  `fc0da7e0-…`, linked to `lower-pcs-test-series` and `lower-pcs-csat-tests`).
- CSAT Sectionals 1–4 (`tests/csat-1` … `csat-4`) are text only and need no files here.

## Land revenue class + 2 bank flags (5 Dec 2026, branch `handoff-land-revenue-flags`)
- **Class built** (git-ignored, `lower-pcs-build/classes/v2-land-revenue/`): notes-en/hi PDF, slides-en/hi PDF + teacher
  copies, `sources.md`, `to-verify.md`. Owner-confirmed facts are marked "source: owner" in `sources.md`.
- **Review_Flag added** in `MERGED_QUESTION_BANK_v2.xlsx` (backup `MERGED_QUESTION_BANK_v2.backup-20261205-204159.xlsx`):
  `UKPCS-UKGK-CH00-0090` (says ZALR Act came in 2021; it is 1950, 2021 was an amendment) and
  `UKPCS-UKGK-CH04-0004` (says revenue police still runs widely; HC ordered it ended Jan 2018, regular police after 2022).
  `CH04-0285` and `CH09-0178` were already flagged.
- **Loader `--apply` DONE** (5 Dec): 6616 questions, 57 tests, none below target. Full Mock 6: `CH04-0004` -> `CH04-0116`
  (owner approved the swap).
- **Owner still to do:** run `supabase/fix-phase50-land-revenue-flags.sql` in the Supabase SQL Editor. It makes the same swap
  in the Warm-up Mock (free), a copy the loader does not touch, and sets both flagged questions inactive so Telegram cannot post them.

## Lower PCS FLT pack, Special Topics Pack, June 2027 validity (5 Dec 2026, branch `lower-pcs-upgrade-pack`)
- **SQL:** `supabase/schema-phase49-lower-pcs-flt-topics-pack-june-validity.sql` (run BEFORE merging).
  New `lower-pcs-flt` (10 FLT, ₹549 offer / ₹799 till 27 Dec), `lower-pcs-topics-pack`
  (10 FLT + CSAT + CA 2026 videos + special classes, ₹1,499 offer / ₹1,999), unlisted
  `lower-pcs-special-videos`. The phase-48 combo is now "Lower PCS Full Upgrade" at ₹999 with
  CA 2026 videos + special classes added. Premium (Upper 2027 TS) gets CSAT Sectionals 1-12.
  Every product and enrollment valid till 30 April 2027 now runs till 30 June 2027.
- **Phase 49b** (owner's call, 5 Dec): the Special Topics Pack is the one add-on: ₹1,400 offer for all, ₹999 for Upper Complete/Premium/Mentorship owners (My Courses offer). The `lower-pcs-tests-csat-upgrade` combo lost its upgrade price and is no longer offered.
- **Phase 49c** (owner: fewer products): Lower PCS page shows only Complete, Test Series ₹1,299 and 10 FLT ₹549. Crash Course and Special Topics Pack are unlisted (link still works); the pack is the single ₹999 upgrade for Upper Complete/Premium/Mentorship owners (My Courses + box on /lower-pcs).
- **Phase 49d:** every product/enrollment ending before 30 June 2027 now ends 30 June 2027 (Upper 2027 = 31 Dec 2027 kept); Revision TS + Mock Mahasangram unlisted; 3-Exam Complete only on /tri.
- **Code:** `SECTION_SUBSETS` entries can pick lessons by title (`titleMatch`);
  `lower-pcs-special-videos` shows Lower PCS Crash Course lessons whose title has
  orientation / land revenue / computer operation.

## Lower PCS page redesigned for sales (28 Nov 2026, branch `claude/project-thread-l0w9e0`)
- `/lower-pcs` now leads with one promise ("The only course you need to crack Lower PCS & RO/ARO"),
  the Complete course price from the database and one big Buy Now (`src/components/LowerPcsBuy.tsx`,
  shows "Purchased" to owners), then "Everything in one course" (notes card + tests card; test counts
  come live from the Lower PCS Test Series), Buy Now again, free mock, "Need only one part?" cards,
  guides, FAQ, a final Buy Now and a small "Ask on WhatsApp" text link. Phones get a sticky Buy Now bar.
- Course pages (`CourseHero`): Buy Now now shows on phones too (it was hidden below 640 px, so phone
  visitors only saw the big green WhatsApp button); WhatsApp is a small "Question? Ask on WhatsApp" link.
- The floating WhatsApp button is hidden below 1024 px on `/lower-pcs` and `/courses/*` (the Buy bar is there).
- No SQL.

## Lower PCS upgrades for Upper PCS buyers (24 Nov 2026, branch `claude/project-thread-om9o8r`)
- **SQL:** `supabase/schema-phase48-upper-buyer-lower-pcs-upgrades.sql` (run BEFORE merging).
  Premium / Complete Prelims Pack / Mentorship owners pay ₹499 for the Lower PCS & RO/ARO
  Test Series, ₹499 for CSAT for Lower PCS, or ₹749 for the new unlisted combo
  `lower-pcs-tests-csat-upgrade` (both; others ₹2,098). All via `metadata.upgrade_from`.
- **My Courses** (`src/app/test-platform/page.tsx`) shows these offers at the top, only to
  students who get the upgrade price and don't own the product (combo hidden if a part is owned).
  Upper Crash Course owners see only the CSAT ₹499 offer (unchanged from phase 47).
- Lead lists for WhatsApp: `/mnt/project-files/test-series-bundle/export-potential-buyers.sql`
  (read-only query) and the merged lists in the project folder `test-series-bundle/leads-24nov/`.

## SEO for Lower PCS and RO/ARO searches (23 Nov 2026, branch `claude/project-thread-ss971v`)
- **New free guide pages** (static, Hindi + English both visible, no database
  calls; layout in `src/components/ExamGuide.tsx`): `/ukpsc-lower-pcs-2026`
  (54 posts, dates, fee, age, pattern, syllabus), `/ukpsc-ro-aro`,
  `/ukpsc-previous-year-papers`, `/uttarakhand-gk-quiz` (free practice hub),
  `/bhanu-joshi` (author page, Person data, "UKPSC Rank 9"). Each ends with a
  link to `/lower-pcs` and links to the others.
- **Structured data** (`src/lib/seo.ts`): WebPage + Breadcrumb + FAQ on every
  guide; `/lower-pcs` got FAQ + course list (prices from the database) and a
  keyword title; organisation `sameAs` now comes from `content/settings.json`
  → `social` (fill `facebook` and `amazonBook` there; empty ones are skipped).
- Sitemap, footer ("Exam Guides" column) and `public/llms.txt` list the pages.
- **Facts** checked 23 Nov from reports of UKPSC's advertisement of 6 Nov 2026
  and the 2026-27 exam calendar (the official PDF could not be opened from the
  cloud). Update `/ukpsc-lower-pcs-2026` when the admit card, answer key or
  result comes out, and `/ukpsc-ro-aro` when the RO/ARO advertisement is out.
- Off-site checklist (Search Console, YouTube links, Google Business Profile,
  backlinks, pitch text): project file `seo/seo-offsite-checklist.md`.

## Last-days price cut (18 Nov 2026, branch `claude/project-thread-qq0j69`)
- **SQL:** `supabase/schema-phase47g-revision-price-cut.sql` (run BEFORE merging):
  Revision Test Series 2026 ₹799 (was ₹999) till 29 Nov; Rank Challenge ₹399 (was ₹499)
  till 25 Nov; Rank Challenge owners upgrade to Revision for ₹400 (was ₹500); others 20% off.
- Top bar now says "Prices cut!"; /revision and /mahasangram buy boxes show the old price
  struck through and a note (`components/final-month/PriceCutNote.tsx`): "Last N days to
  finish your revision through tests" + "no time? submit and just read the answers".
- Lower PCS early bird (same PR): the top bar also lists Lower PCS Complete ₹3,299 (was ₹3,599)
  and 3-Exam Complete ₹3,599 (was ₹3,899) while their founding price runs (till 6 Dec, phase 47);
  /lower-pcs has an "Early bird offer" box. The bar keeps running after 29 Nov with only these.

## Crash Course Video 40/41 = Uttarakhand CA 2026 Part 1/2 (22 Nov 2026)
- `content/crashCoursePlan.json`: Video 40 "UK CA Part 1 – Appointments, Laws, Budget, Rankings, Schemes",
  Video 41 "UK CA Part 2 – Projects, Defence, Environment, Awards, Sports" (old 40 "State Schemes…" and
  41 "State Budget Highlights + Economic Survey" names gone from the release calendar).
- `supabase/schema-phase47h-ca-part1-part2-videos.sql` (owner runs AFTER putting the Part 2 video on
  Video 41 in Admin → Lessons → Crash Course): hides the old Video 40, renames 40/41, repoints the
  Lower PCS copy of old 40 to the new 40, moves the copy of 41 from Part A to "Part D: Current Affairs"
  (sort 635), and copies video + PDFs from the Crash Course lessons to their copies. No deletes.
- Uttarakhand Crash Course: shares the Crash Course lessons (no copies), so the renames show there
  directly. `src/lib/course-subsets.ts` `UK_CA_VIDEOS` = {40, 41} keeps both in the Uttarakhand
  Crash Course (not the National one), since their module is "Current Affairs", not "UK …".
- 47h fix: the first version hid the new Video 40 too (its title also had "State Schemes"); the old one
  is now matched on "Disaster Management" and the newest other Video 40 is shown again. Re-run 47h.
- `supabase/schema-phase47i-merge-duplicate-crash-videos.sql`: Crash Course videos listed twice (an
  old notes-only "video coming soon" row + a row with the video, e.g. 36, 37): moves the PDFs onto the
  video row, hides the notes-only row, repoints Lower PCS copies to the video row and copies the video.
- Lesson list (`/test-platform/lessons/[slug]`) now shows a thumbnail for YouTube lessons too
  (`lessonThumbnailUrl` → `i.ytimg.com/vi/<id>/hqdefault.jpg`); before, only Bunny lessons had one.
- Copies (`lessons.source_lesson_id`) are NOT synced by the admin page: after changing a Crash Course
  lesson's video/PDF, edit the copy too, or re-run a sync like step 4 of that SQL.

## Lower PCS + RO/ARO relaunch (17 Nov 2026, branch `lower-pcs-relaunch`)
The site is now organised by exam: **Lower PCS & RO/ARO** (`/lower-pcs`, main),
**TRI** (`/tri`), **Upper PCS** (`/upper-pcs`) and **Solo Packs** (`/solo-packs`, was Subject Packs; metadata tab key still `individual`).
The top menu has one entry per exam; `/courses` and `/test-series` list every
product grouped by exam.

- **SQL:** `supabase/schema-phase47-lower-pcs-relaunch.sql` (run BEFORE merging)
  creates the products, copies the Crash Course lessons into the Lower PCS Crash
  Course (same video ids + PDFs, "Video N" dropped from titles, `lessons.section`
  headings) and adds "Coming soon" placeholders (lessons without a video, tests
  with 0 questions). `supabase/schema-phase47b-upper-2027.sql` runs on **30 Nov**:
  Crash Course → Upper PCS Video Revision Program ₹2,499, Complete Prelims Pack →
  Upper PCS 2027 Complete ₹3,599, Premium → Upper PCS 2027 Test Series ₹1,499.
- **Phase 47c** (`supabase/schema-phase47c-revision-tests-only-in-revision.sql`, 17 Nov):
  Uttarakhand / CA Revision tests belong ONLY to the Revision Test Series (made from
  Premium questions, so they'd repeat elsewhere); Basic Test Series off the store;
  Lower PCS Test Series is 67 tests (44 live day one).
- **Phase 47d** (17 Nov): "2026" kept in Revision Test Series 2026 and All Uttarakhand Rank
  Challenge 2026 (owner's wish: shows they are for the 2026 exam). `separate_total` also
  drives "Save X%" on course pages; `false` = no saving shown (bundles of unsold parts).
- **Free Lower PCS Mock** (17 Nov): test `ee7a47b0-…` (free, 150 Q, 2 h), filled by SQL the owner runs
  (`/mnt/project-files/lower-pcs-remodel/sql/lower-pcs-free-mock.sql`, kept out of git). Owner's wish:
  students should not be able to tell which paper it comes from, so the site, test name, topics,
  explanations and figure paths never name its source. Figures: a line `[[img:/mock-figures/qNNN.png]]`
  in a question shows `public/mock-figures/...` (`QuestionText.tsx`, used by TestRunner and AnswerReview).
  A "Free Lower PCS Mock Test" card shows on Lower PCS, TRI and Solo Packs course pages
  (`FREE_MOCK_TEST_ID` in `lib/catalog.ts`; other course pages keep the old free sample mock).
- **Phase 47f** (17 Nov, `supabase/schema-phase47f-free-samples.sql`): free samples. The UK History
  lesson "Prehistory, Ancient Sources & Tribes, Kunindas, Katyuri" (`lessons.is_free`, video + notes) in
  every course that has it, and the first ready topic test of Uttarakhand Intensive and of Current
  Affairs Intensive (`tests.is_free_test`; never a Revision test). Course pages show "Free sample ·
  Watch now + PDF notes" (CourseOutline) and "Free · Try now" (test list).
  The free class also gets a big card in the course page's "Watch Free Demo" area
  (`FreeSampleLessons.tsx`): "a sample class from our courses".
- **Phase 47e** (17 Nov, `supabase/schema-phase47e-solo-test-series.sql`): "Subject Packs" renamed
  **Solo Packs** (`/solo-packs`; `/subject-packs` and `/individual` redirect). Three test series sold
  there on their own: Uttarakhand Intensive TS (`uttarakhand-intensive`, 20 tests, ₹599), CSAT TS
  (`lower-pcs-csat-tests`, 18 tests, ₹499), Current Affairs TS (`current-affairs-intensive`, 12 tests,
  ₹399), all valid till 30 Apr 2027.
- **Homepage quick-link cards** (`content/home.json` → `src/app/page.tsx`): books show their covers
  (`public/covers/`) and Buy Now · ₹499; exam cards have a "Choose a course" dropdown
  (`QuickLinkMenu.tsx`, field `menu` = exam tab) listing that page's courses with prices.
- **Course-page banner** (`src/components/CourseHero.tsx`, 17 Nov): one data-driven header for
  every course (chips, Poppins title, facts row, price + offer date, Buy Now + "Ask on
  WhatsApp" to 8317390586 via `CourseEnquiryButton`). No per-course image carousels needed;
  set `metadata.card_title` / `card_tagline` / highlights to change what it says.
- **Store listing lives in `packages.metadata`:** `exam_tab` (lower / tri / upper /
  individual), `listed` (false = hidden from lists, page + access still work),
  `sale_ends_at` (hidden and not buyable after it), `card_label` (chip on the card),
  `separate_total` ("bought separately" line). Never set `is_active = false` to hide
  a product: buyers would lose access.
- **Bundles inside bundles** now grant access (3-Exam Complete → Lower PCS Complete →
  CSAT → its classes and tests): `getOwnedPackageIds` expands until nothing new.
- **Section subsets** (`src/lib/course-subsets.ts` `SECTION_SUBSETS`): CSAT Classes and
  Current Affairs 2026 videos show Part E / Part D of the Lower PCS Crash Course, so
  those videos are uploaded once, to the Lower PCS Crash Course.
- **Filling placeholders:** edit the placeholder lesson in Admin → Lessons and add the
  YouTube/Bunny id + PDFs. A new lesson takes the section of the lesson above its sort
  order: for a new current affairs video use sort order 650, 660 … (Part D is 600–640).
  Tests: load questions into the placeholder test (fixed ids in phase 47).
- Course pages show the lesson outline (sections, "Coming soon") for the new courses
  and the release calendar only for the old Crash Course family; test lists show every
  test by title with "Coming soon" on empty ones. CSAT tests go to the CSAT tab even
  when named "Sectional".

## Live now (www.ukpscdecoded.in)
- **Store:** Courses page (crash course, crash course + test series
  bundles, mentorship) and Test Series page (all test series, bundles,
  mentorship). Razorpay live checkout with coupons; `PAYMENTS_ENABLED=true`.
- **Test platform:** email-code login (sessions last until 31 Dec 2026, 2
  devices max), 57 tests + Free Sample Mock, analysis, XP/streaks,
  mentorship booking, admin tools (`/test-platform/admin`).
- **Second round, 17 Nov (white student area, new cards, menus, WhatsApp
  login, cached pages):**
  - **Whole site white.** `src/app/test-platform/layout.tsx` no longer has
    `theme-dark`, so My Courses, the test screen, results and Admin are
    white too (only the footer stays dark). To go back, add `theme-dark` to
    that div. The test screen's question drawer and submit box now sit above
    the top menu (they were partly hidden behind it on phones).
  - **Home toppers** (`HomeToppers.tsx`): only the top 3 names and districts
    of the latest Rank Challenge mock, no scores, no student count, no link
    to the full list; shown after "Our Courses".
  - **Product cards** (`CourseCard.tsx` + `CourseCardActions.tsx`): white
    card, coloured strip and kind label, price with the old price struck out
    and "% off", Buy Now + Details.
  - **Menu** (`Navbar.tsx`): Courses, Test Series and Books open a list.
    Courses and Test Series are filled from the active packages (the layout
    passes them in); Books lists the guidebook and the Polity Decoded e-book.
    The desktop menu now starts at 1280 px; smaller screens get the phone menu.
  - **WhatsApp login** (off until set up): with `AISENSY_API_KEY` and
    `AISENSY_CAMPAIGN_OTP` in Vercel, the login page shows a WhatsApp tab
    first and Email second. The code is stored in `login_codes` with
    `wa:91XXXXXXXXXX` in the email column (no SQL needed). A number saved on
    exactly one account logs into it; a new number asks for name + email and
    makes an account; a number on two accounts, or an email that already has
    an account, is told to use email login. Steps: `docs/WHATSAPP_AUTOMATION.md`.
    Not tested against a real AiSensy account.
  - **Cached public pages.** The root layout reads no cookies and has
    `revalidate = 300`, so home, /courses, /test-series, books, articles,
    answer key etc. are served from Vercel's cache (rebuilt at most every
    5 minutes: a price or banner change can take 5 minutes to show). The
    browser works out login state: readable cookie `ukd_in` (set at login,
    no identity in it) plus `/api/me` (logged in? owned package ids),
    see `src/lib/session-client.ts`. Still run on every visit: student
    area, checkout, /revision, /mahasangram, /courses/[slug] (they show
    personal prices or "Purchased").

- **Toppers, answer key, WhatsApp, Clarity (17 Nov):**
  * Home shows the top 5 of the latest published Rank Challenge mock
    (`HomeToppers.tsx`, cached 10 min; hidden until a result is out).
  * `/answer-key`: until the key is published it collects name + mobile +
    district into `mock_registrations` (source `answer-key`, email saved as
    ""; Admin → Mock Registrations). On exam evening fill the sets in
    `content/answerKey.json` (one letter per question, X = ignore), set
    `"published": true`, merge: the score calculator appears. **Owner to
    confirm** the 150 questions / 1 mark / 0.25 negative values in that file.
  * WhatsApp through AiSensy (`src/lib/whatsapp.ts`): "payment received"
    after `completeOrder`, and a mock-day reminder from the 8 am
    `telegram-mcq` cron (`src/lib/mockReminders.ts`). Both are OFF until
    `AISENSY_API_KEY` + `AISENSY_CAMPAIGN_PAYMENT` / `AISENSY_CAMPAIGN_MOCK_DAY`
    are set in Vercel. Owner steps and template text: `docs/WHATSAPP_AUTOMATION.md`.
    The AiSensy call has not been tested against a real account yet.
  * Microsoft Clarity loads only when `NEXT_PUBLIC_CLARITY_ID` is set
    (`Clarity.tsx`); the Privacy Policy mentions it.
  * Still to do after 25 Nov: WhatsApp-code login, static public pages
    (fewer Vercel calls), student area in the light theme.
- **Hindi / English switch (17 Nov):** a हिंदी / EN button in the top bar
  (`SiteLangToggle.tsx`). Text written as `<T en="…" hi="…" />` (`T.tsx`)
  is in the page in both languages and CSS shows one (`<html data-lang="hi">`,
  set before paint by the inline script in `layout.tsx` from localStorage
  `ukd-site-lang`, or Hindi when the phone's language is Hindi). No cookie,
  so it works on static pages. Translated so far: menu, home chooser and
  tiles, `/revision`, `/mahasangram`, BuyBox, timetable labels, Buy Now /
  Know more buttons, login, checkout. Product names and text that come from
  the `packages` table are still English only. Checkout also shows a
  "secure payment by Razorpay / WhatsApp help" line.
- **Light theme (17 Nov):** the public site and store are now light (white
  cards on a soft off-white page); the student area under `/test-platform`
  (dashboard, tests, results, admin) and the footer stay dark. No page
  classes were rewritten: `src/app/globals.css` remaps the dark-surface
  utilities (`bg-graphite-600..950`, `border-graphite-500..950`,
  `text-graphite-50..500`, `text-white`, pale saffron/jade/danger text) to
  `--ui-*` variables. `.theme-dark` on a wrapper restores the dark values
  (`src/app/test-platform/layout.tsx`, `Footer.tsx`); `.on-color` keeps white
  text on a coloured tile, photo or gradient set by inline style. To make
  the student area light too, remove `theme-dark` from that layout and check
  the test screen. Local preview without the database: a small mock of the
  Supabase REST API is enough for the public pages.
- **Audit quick wins (17 Nov):** the "Which one is for me?" chooser
  (`src/components/final-month/WhichOne.tsx`, now with Hindi lines) is the
  first thing under the home carousel till 29 Nov; the free sample test sits
  above "Our Courses"; home quick-link tiles take an optional Hindi line
  (`labelHi` in `content/home.json`); `/mahasangram` and `/revision` mention
  the free Warm-up Mock only while it is open (otherwise the next mock date);
  small grey text on the store, checkout and final-month pages is one step
  brighter. Full audit and the December list (light theme, Hindi store
  pages, WhatsApp login): project file `website-audit/website-audit.md`.
- **Buy Now everywhere (12 Nov):** every product tile and card has a
  Buy Now button (straight to `/checkout/<slug>`) next to Know more: home
  quick-link tiles (`buy` slug in `content/home.json`), home "Our Courses"
  cards (Revision, Mahasangram, Crash Course pinned first), the "Which one
  is for me?" tiles, and the Revision step on `/mahasangram`. Buy buttons
  stay `web-only` (hidden in the Android app, Play policy).
- **Video order (13 Nov):** course lesson lists show "Video N" lessons in
  number order (1, 2, 3 …) whatever order they were uploaded in
  (`src/lib/lesson-order.ts`, used by `getPackageLessons` and the admin
  Lessons page). Lessons without "Video N" in the title keep their admin
  position. No database change.
- **Store order (27 Sep):** Courses and Test Series pages lead with the
  Complete Prelims Pack ("Best Buy"), then Premium Test Series
  ("Recommended — includes all test series"), then the individual products.
  The Standard Test Series + Crash Course bundle is switched off.
- **Uttarakhand Crash Course** (`uttarakhand-crash-course`, ₹1899, video
  course): 25 Uttarakhand lectures + 3 Google Meet live sessions, access
  till 31 Dec 2026. Set up by `supabase/fix-phase23-store-uttarakhand-crash-course.sql`.
- **Crash course:** tentative plan on the course pages
  (`content/crashCoursePlan.json`), video lessons (Admin → Video Lessons,
  unlisted YouTube links; `/test-platform/lessons/crash-course`), refund check
  (fewer than 3 lessons watched).
- **Books:** `/buy-book` (print book) and `/buy-ebooks` (Polity Decoded
  ₹59). The e-book PDF is in the private Supabase bucket `ebooks`; buyers get
  a 24-hour signed link (`src/lib/ebooks.ts`).
- **Free resources:** `/free-content` (PYQ trackers, 60-day plan PDFs in
  `public/uploads/`, guides), `/pyq-tracker`, daily current affairs.
- **SEO:** per-page canonicals, vercel.app → www redirect, sitemap with
  course pages, JSON-LD (organisation, courses, FAQs), share image,
  `public/llms.txt`. Google Search Console and Bing Webmaster verified;
  sitemap submitted; 8 main pages submitted for indexing (27 Sep).

## Done (29 Sep)
- **Ownership & operator split:** Updated About page with separate profiles:
  * **Founder:** Bhanu Joshi (9-year UPSC/UKPSC prep journey, created platform)
  * **Operator:** Varun Joshi (Owner since 10 Oct 2026, 4+ years business experience: Sr. Executive at Tecgenome, Trader/Market Analyst at RPG Trading Dubai, Manager at Brillify Global)
  * **Content clarification:** Bhanu developed the book/course material, continues free YouTube guidance
- **Settings update:** `settings.legal.ownerName` changed to "Varun Joshi" for legal pages
- **Legal pages updated:**
  * Footer: "© [year] UKPSC Decoded. Owned and operated by Varun Joshi."
  * Terms page: Added Varun Joshi's contact (email + Telegram)
  * Privacy & Refund policy: Auto-pull Varun's name from settings
- **Crash course date shift (5 Oct):** Shifted all course videos, live sessions, and early-bird pricing from 2 Oct to 5 Oct (`crashCoursePlan.json`, `seed-phase5-pricing-update.sql`)
- **PR #66 merged:** All website changes deployed live. Pricing now correctly shows "till 5 October" for founding price.
- **Website live:** All pages verified working, pricing labels correct, ownership split visible on About page.
- **Android Phase 1 + 2 prep:** the `android-app-phase1` work (logo icons, maskable
  icons, `/app` home, shortcuts) merged in; `/delete-account`
  page (footer, privacy, sitemap), Play Store feature graphic and listing text
  (English + Hindi) in `docs/play-store/`.
- **Student mobile numbers (30 Sep):** before this, a mobile number was saved
  only at checkout. Now sign-up asks name + mobile (required); students without
  one see an "Add your mobile number" card on My Courses. **Admin → Students**
  lists every account (search, filters, call / WhatsApp buttons, CSV). Privacy
  Policy says we may call or WhatsApp. Numbers are in `users.phone`.
- **Universal offer + offer emails (30 Sep):** Admin → Coupons → "Universal
  offer": one code, % off any package, once per student, runs N hours (default
  48). While it runs, a bar at the top of the site shows the code + countdown and
  checkout applies it automatically. "Email this offer" sends a bilingual email
  (test to yourself first, then batches of up to 100; nobody twice; unsubscribe
  link). Needs `supabase/schema-phase24-offer-emails.sql` run once. A universal
  code is a `coupons` row with type `single_use_percent` and max_uses 1,000,000.
  Resend free plan = 100 emails/day including login codes.
- **Crash course text check (30 Sep):** video numbers now follow release order
  (old 34/35, 39-41, 47-49 renumbered); live-session video references fixed (28
  Oct = UK Polity 18-19, 22-23 only); live sessions are Wednesdays (the +3 day
  shift moved them off Sundays); revision 19-29 Nov; book name "Uttarakhand
  Decoded" everywhere (as on the cover). Store text in the database needs
  `supabase/fix-phase25-crash-course-dates.sql` (old dates, "8-10 live
  sessions", "TRI Exam").
- **60-Day Master Plan (1 Oct):** spreadsheet for students (1 Oct → 29 Nov exam):
  book chapter (EN + HI) + crash course video + national self-study + PYQ
  clusters + test of the day, all 62 tests + Free Sample Mock scheduled,
  progress sheet. Kept out of git (repo is public); the owner has the .xlsx.
  The crash course calendar now releases videos on the plan's watch days (2-3
  a day, 5 Oct – 18 Nov; videos 4-34 moved 1-2 days later) and the plan page
  shows the matching book chapter per Uttarakhand video (`book` field in
  `content/crashCoursePlan.json`).

## Test series quality review (1 Oct) — run it on the laptop
- A student found the sectional tests below UKPSC standard: basic Uttarakhand
  questions asked again and again, missing statements, wrong answers, and
  doubtful current affairs. **`docs/TEST_REVIEW.md`** has the steps and a
  prompt to paste into Claude Code on the laptop (the question files are only
  there).
- New scripts: `export-tests-for-review.mts` (one review file per test, with
  automatic flags, open student reports and the same fact in other tests),
  `apply-review-decisions.mts` (decision CSVs → workbooks, dry run first,
  backups), and loader `--harden` (each topic test at most 20% Easy / 30% Hard;
  every test except the Free Sample Mock, Full Mocks included). Shared checks in
  `question-checks.mts`. The audit now also flags missing statements, Hindi
  with fewer statements, explanation/answer-key disagreements on statements,
  and one-line Easy questions.
- A `Review_Flag` now drops CMB- (combined) questions too.

## Test series review done on the laptop (1-3 Oct) — waiting for the owner's OK
- **All 4,050 live questions reviewed** (21 subagent batches), then every
  replacement the loader brought in, in rounds, until each incoming question
  had been checked. Decisions: `test series questions/review/decisions/`
  (batch-01 … batch-44, git-ignored), applied to the workbooks with backups in
  `test series questions/backups/`. Roughly 800 questions dropped (too easy,
  repeats, doubtful, outdated, incomplete), ~1,000 fixed (answer keys, missing
  statements, Hindi), many relabelled.
- **Web search ran out** (200 per session) part-way: some 2025-26 current
  affairs and Uttarakhand budget figures were kept from memory (CH04-0052,
  Lala Lajpat Rai's 1913 sacred-thread ceremony place, was dropped as doubtful). Raise
  `CLAUDE_CODE_MAX_WEB_SEARCHES_PER_SESSION` before the next review.
- **Student reports (6, all open):** UKD date (2 reports, valid — the wrong
  question is dropped), Mukandi Lal's paper "Tarun Kumaon" (valid — key fixed),
  "Neither I nor II" pasted into a UMM statement (valid — fixed), Hill
  Development Council matching (valid — dropped, two wrong pairs), red litmus
  pH (not valid). Resolve all 6 in Admin → Reports after the loader `--apply`.
- **Loader fixes:** a replacement for a dropped live question no longer takes
  a question that is live in another test (later tests were emptied, e.g.
  Geography Sectional II); UK topic tests swap questions from other chapters for
  unused on-topic ones.
- **Bank ran dry** in History / Geography / Polity / Science: 163 questions
  flagged "too easy" or cross-test "repeat" were restored (as Easy) to keep the
  tests full (`batch-22-restore-to-fill.csv`), plus 15 Uttarakhand current
  affairs ones (`batch-35`, `batch-36`). **Add Medium/Hard questions** for these
  subjects and for UK current affairs, then re-run the loader.
- **New test headings (owner):** Uttarakhand (Post-Independence) → Uttarakhand:
  Freedom Struggle to Statehood (1900-2000) (adds CH04 20th-century questions);
  Gorkha & British rule & Freedom Struggle → Gorkha & British Rule (to 1900)
  (rebuilt with `--recompose`); Demography & Census → Demography, Society &
  Tribes (adds CH11 tribes/society); Economy Development & Budget → Economy,
  Budget & State Schemes (adds CH10). Database names: run
  `supabase/seed-phase26-rename-uk-topic-tests.sql`.
- **Part 2 (spare facts → statement questions):** only 3 new CMB- questions so
  far (Demography, post-2000) — most spare facts could not be checked without
  web search. CMB- edits live in the decision files: after re-running
  `build-combined-questions.mts`, re-run `apply-review-decisions.mts --apply`.
- **Telegram quiz CSV** (`QUESTION_BANK_FOR_TELEGRAM.csv`, row 12 Garv-Bhanjan
  = Mahipati Shah; row 59 order of zones) is wrong but left alone on the
  owner's instruction.
- **To go live (owner):**
  ```
  cd website
  npx.cmd --yes tsx scripts/load-question-bank.mts --harden "--recompose=Gorkha & British Rule (to 1900)" --apply
  ```
  Use exactly the same flags as the approved dry run. Then run the phase-26
  SQL, then resolve the reports.

## YouTube video editing (30 Sep)
- `video-edit/` = FFmpeg scripts to edit Video 1 on the laptop (steps in `video-edit/README.md`).
  Footage in `raw/`, `ASSETS/`, `music/`, output in `work/` + `export/` (all git-ignored).

## Question bank (27 Sep clean-up)
- 79 generator-filler questions ("(Item #N)" + fake statement 2) corrected
  in the workbook and back live; the loader rejects that filler pattern.
- Audit fixes: wrong years, answer given away, broken/missing Hindi,
  "…is Both I and II." option text pasted into 15 stems, 6 unverifiable
  current-affairs questions dropped (Review_Flag).
- Free Sample Mock (the main sales test) hand-reviewed; 7 hand-picked swaps
  in `test series questions/TEST_OVERRIDES.xlsx` (applied on every loader
  run). Mix: UK 16, Polity 7, History 5, Geography 5, Sci-Tech 5, Economy 5,
  Environment 3, CA 4; Easy/Medium/Hard 12/34/4. Review files:
  `FREE_MOCK_REVIEW.xlsx`, `AUDIT_FIXES_REVIEW.xlsx`.
- After a free mock, students who don't own Premium see a buy card with
  their weakest subject.
- Confirmed 27 Sep (local): loader dry run shows 0 changed questions in
  every test and all 7 swaps already applied, so the bank is live.

## Android app — Phase 1 done (27 Sep, branch `android-app-phase1`)
- `public/manifest.json`: `start_url` is now `/app?source=app`; `id` stays
  `/test-platform` so existing installs keep the same app; shortcuts for
  Test Series, My Courses, Free Resources, Books.
- New icons from the logo (saffron BookOpen on graphite), including real
  maskable icons with padding: `scripts/make-app-icons.mts` redraws them.
  Service worker cache bumped to `ukpsc-shell-v2` so phones pick them up.
- `/app` (app home, noindex): My Courses (when logged in), Test Series,
  Video Courses, Books & E-book, Free Sample Mock, and free resources
  (PYQ Tracker, 60-Day Plan PDF, Current Affairs). No lead popup there.
- Still to do from Phase 1: check the key flows inside the installed app
  (APP_PLAN step 3). `assetlinks.json` comes in Phase 2.

- **60-Day Master Plan on the website (5 Oct):** `/pyq-tracker` → "60-Day Plan"
  tab now shows the new plan (`src/lib/masterPlan.ts`, generated from the
  planner source: video, book EN/HI, self-study, PYQ, tests, live), opens on
  today's phase and highlights today. The free PDF
  `public/uploads/UKPSC-60-Day-Master-Plan-2026.pdf` is the new printable
  planner (new name so phones don't reopen a cached copy); the old
  `UKPSC-60-Day-Prep-Tracker.pdf` path holds the same file for old links. Old `prepPlan` removed from `pyqData.ts`.
- **Android app (5 Oct):** PWABuilder APK installed on the owner's phone and
  opens full-screen (assetlinks upload-key fingerprint works). Added a bottom
  tab bar (Home · Courses · Tests · Free · Login/My Courses) that shows only in
  the installed app (`display-mode: standalone`, `src/components/AppTabBar.tsx`);
  hidden during tests and checkout. The website is unchanged.

- **Protected lessons (5 Oct, needs `supabase/schema-phase27-protected-lessons.sql`
  run BEFORE merging):** a lesson's video can be a Bunny Stream video ID
  (signed embed link valid 6 h, made per view; Bunny library allows only
  ukpscdecoded.in as referrer) or an unlisted YouTube link (title bar/logo
  covered). Both show a drifting watermark of the student's email/phone and
  use our own full-screen button so it stays visible. Admin → Video Lessons
  has EN PDF / HI PDF upload per lesson (private bucket `lesson-notes`,
  direct signed upload, 50 MB max); students download a copy stamped with
  their email/phone (`/api/lessons/[id]/notes?lang=en|hi`, stamped copy
  cached under `stamped/<user>/`). Env: `BUNNY_STREAM_LIBRARY_ID`,
  `BUNNY_STREAM_TOKEN_KEY`.

- **New logo (5 Oct):** round UKPSC Decoded badge (source
  `scripts/assets/logo-source.webp`; `npx.cmd --yes tsx scripts/make-app-icons.mts`
  rebuilds `public/logo-badge.png`, all `public/icons/*` incl. maskable, and
  `docs/play-store/app-icon-512.png`). Used in the navbar, footer, Razorpay
  book checkout and the lesson-PDF stamp (faint centred badge + email/phone;
  stamped copies cached under `stamped/v2/`). The installed app's home-screen
  icon changes only with the next PWABuilder build — rebuild with the SAME
  signing key (upload `signing.keystore`, never "Create new").
  The home carousel shows the badge above the title on text (gradient)
  banners only; picture banners carry the logo inside the designed image.
  AI prompts for the product banners (1920x600 + 1080x1080 mobile):
  `docs/CAROUSEL_PROMPTS.md`.

- **Designed carousel banners (12 Oct):** five picture banners, desktop
  1920x600 + phone 1080x1080 WebP, in `public/banners/` (shipped with the
  site, nothing to upload): Complete Prelims Pack (gold), Premium Test Series
  (crimson), Crash Courses — Uttarakhand + National (teal, links to
  `/courses`), Mentorship (violet), the book (navy, links to `/buy-book`).
  No prices or dates on them. New `banners.link_url` column overrides the
  course-page link; a banner with a link needs no package. Owner runs
  `supabase/fix-phase35-designed-banners.sql`. To change a banner later,
  edit the picture in Canva at the same size and replace the file.
- **Speed (14 Oct):** fonts are self-hosted with `next/font` (Inter +
  Poppins, no Google Fonts request), the navbar/footer logo is a 10 KB
  `logo-badge-160.webp` (was the 238 KB PNG on every page), and the e-book
  page uses WebP images (~4.6 MB → ~250 KB). Supabase is in Singapore
  (ap-southeast-1), so `vercel.json` pins the server functions to Singapore
  (`"regions": ["sin1"]`) instead of Vercel's US default.
- **YouTube lesson thumbnails (13 Oct):** lessons stored as YouTube videos
  (e.g. Videos 1 and 9) now show YouTube's thumbnail on the plan and lessons
  page (`lessonThumbnailUrl` in `src/lib/lessons.ts`; Bunny first, then
  YouTube).
- **App: no prices or buy banners (12 Oct):** inside the Android app
  (`html[data-app]`) prices, savings, founding labels, the home carousel and
  the store-page Buy Now banners are hidden (`web-only`). The app note now
  says "Already purchased? Log in with the same email you used, and your
  courses will appear in My Courses." Never mention buying on the website
  inside the app (Play payments policy); say it on WhatsApp/Telegram/YouTube.
- **Store page tops + Books redesign (12 Oct):** `/courses` opens with the
  Complete Prelims Pack banner and `/test-series` with the Premium Test
  Series banner (`src/components/PageHeroBanner.tsx`): price + Buy Now
  straight to `/checkout/<slug>` (app: opens the course page, no buying).
  `/buy-book` is now an overview with three tabs (English Book, Hindi Book,
  E-Books → `/buy-ebooks`); "Read Samples & Order" opens
  `/buy-book/order?lang=en|hi` with the sample PDFs (step 1), the address
  form and Razorpay payment (step 2). Order logging to the Google Sheet and
  `/api/create-book-order` are unchanged. Fixed the Hindi Chapter 27 sample
  link (the file name has a space before ".pdf").

- **Retests (6 Oct):** each test can be taken once plus 2 retests
  (`MAX_ATTEMPTS_PER_TEST = 3` in `src/lib/tests.ts`, enforced in
  `/api/tests/[testId]/start`; a timed-out attempt counts; admins unlimited).
  The result page shows "Retest (n left)" and "Results of all attempts"; the
  student's course list shows View/Latest result, All n attempts and Retest.

- **Crash course plan with thumbnails (7 Oct):** `CrashCoursePlan` shows the
  video schedule first (always open, bigger), then live sessions. A lesson
  titled "Video N …" in that course fills slot N: its Bunny thumbnail shows to
  everyone (needs `BUNNY_STREAM_CDN_HOST` in Vercel); only owners can click
  through to watch, others see "For enrolled students". The lesson list also
  shows thumbnails. Custom thumbnails need `BUNNY_STREAM_API_KEY` too. A free
  demo video (course metadata `demo_videos`) titled "Video N …" (or named like
  plan video N) fills that slot as "Free · Watch now" (links to #free-demo).

- **Free sample lessons (7 Oct):** Admin → Lessons → "Make free" on a lesson
  (needs `supabase/schema-phase29-free-sample-lessons.sql`). Any logged-in
  student can then watch it and download its stamped PDFs; the plan shows
  "Free sample · Watch now". Non-owners opening any other lesson are sent to
  the course page. Video 4 is the first sample (owner, 7 Oct).

- **Play rejection: Misleading Claims (8 Oct):** "Missing source link for
  government information". Fixed by (1) a store description with official
  sources (psc.uk.gov.in, sssc.uk.gov.in, uk.gov.in) and a "not a government
  entity" disclaimer at the top, and (2) the same disclaimer + links in the
  site footer (`Footer.tsx`, shows in the app). Then Publishing overview →
  Send changes for review.

- **National Crash Course (9 Oct, ₹1899):** `supabase/seed-phase30-national-crash-course.sql`
  creates `national-crash-course`. It has no lessons of its own: `src/lib/course-subsets.ts`
  maps it to the Crash Course's national "Video N" lessons (27 videos: no "UK …" modules,
  no videos 40/50) and 4 live sessions (no Uttarakhand ones). Owning it or the Crash
  Course opens those lessons and PDFs (`getCourseLessons`, `canAccessLesson`). Admin →
  Lessons shows a "don't add lessons here" note for it. Live-session Meet links are
  shared the usual way.

- **Uttarakhand Crash Course shares lessons too (9 Oct):** `course-subsets.ts` now maps
  `uttarakhand-crash-course` to the Crash Course's Uttarakhand videos (26: "UK …"
  modules + 40 + 1 + CSAT 47-48 + 50; live 14 Oct, 28 Oct, 18 Nov). National = 28 videos (now
  incl. 50), 4 live. Upload every video once, to the Crash Course. The Uttarakhand
  course's own old lessons are ignored. Course text: `supabase/fix-phase31-crash-course-subsets.sql`.

- **Launch prices back (10 Oct):** `supabase/fix-phase32-restore-launch-prices.sql`
  extends `founding_ends_at` to 29 Nov 2026 for every active package with a lower
  founding price (they had ended 5 Oct). Weekend offer: universal code WEEKEND12 (12%).

- **Subset courses (10 Oct):** Uttarakhand + National Crash Course now ₹1699
  (`supabase/fix-phase33-subset-course-price.sql`). Their lesson lists show the
  Crash Course video number (not the position) plus a note that gaps are the
  other part's videos, so students don't think videos are missing.

- **Telegram promo (17 Nov):** the closing message after the 7 daily polls (`promos()` in
  `src/lib/telegramMcq.ts`) pushes the Revision Test Series + Lower PCS Test Series till
  `REVISION_PROMO_ENDS` (25 Nov), then Lower PCS + TRI, then after 27 Dec TRI + RO/ARO. The intro's
  countdown switches from Upper PCS to Lower PCS after 29 Nov. Preview: `/api/cron/telegram-mcq?preview=1` (admin).
- **Telegram daily quiz (12 Oct):** `/api/cron/telegram-mcq` runs 08:00 IST
  (vercel.json): 7 Telegram quiz polls (bilingual, with explanation) from the view
  `telegram_unused_questions` (active, in no test, never posted), then a rotating
  promo. Posted ids go to `telegram_posted_questions` (no repeats; one run per IST
  day). Admin: `/api/cron/telegram-mcq?preview=1` (dry run) or `?send=1`. Needs
  SQL phase 34 + env TELEGRAM_BOT_TOKEN, TELEGRAM_CHANNEL_ID. The old Apps Script
  bot (Google Sheet) is separate; turn its trigger off to avoid double posts.

- **Telegram quiz text (12 Oct):** intro names Upper PCS (29 Nov 2026) + Lower PCS
  (Dec 2026) with a live day countdown; 4 closing messages rotate daily (real countdown,
  no invented scarcity), links /courses and /test-series (`src/lib/telegramMcq.ts`).
  After 29 Nov the countdown reads 0: switch the texts to Lower PCS then.

- **Big thumbnail cards (12 Oct):** in the Crash Course Plan, uploaded videos are large
  cards (full-width 16:9 thumbnail, "Video N" badge, play/lock icon; 1 per row on phones,
  2 on desktop), shown to everyone; not-uploaded videos stay compact rows. Thumbnails:
  brand-led Canva template (no face, owner joining government service).

- **CSAT tests + CSAT Test Series ₹299 (18 Oct):** 6 original CSAT mocks (100 Q,
  bilingual, UKPSC pattern; tests 1-2 at 2025 level, 3-4 between, 5-6 at 2024
  level) built by `test series questions/csat-tests/generator/build.py`
  (git-ignored; also writes the paper/solution PDFs and `csat-questions.json`).
  `scripts/load-csat-tests.mts` (dry run, then `--apply`) loads them into CSAT 1-6:
  120 min, 1.5 marks each, 1/4 negative. Premium, Complete Prelims Pack and
  Mentorship buyers get them through Premium. `supabase/fix-phase36-csat-test-series.sql`
  links CSAT 1-6 to `csat-test-series`, sets ₹299 flat and switches it on only when
  all 6 tests have 100 questions; removes "coming soon" from Premium. The result
  page shows "CSAT is qualifying (33% = 49.5)" for CSAT tests. The main loader
  still skips CSAT tests. Question ids `CSAT-T01-Q001` …; to change a question,
  edit the generator, rebuild (output is reproducible), dry run, `--apply`.

- **Mock Mahasangram + Revision Test Series (4 Nov, PR #101 merged):** Mock Mahasangram (₹499, different from Basic,
  `mock-mahasangram`) = Premium's Full Mock 7-12 as live mocks on 12, 15, 18, 21, 22, 25 Nov (moved from 24/27 by phase 40)
  (`tests.live_series = 'mahasangram'`; opens `release_at` 12 noon, only first attempts
  started by `rank_until` 6 pm are ranked, result + solutions + ranks at `result_at` 8 pm).
  Full Mock 7 is free for all. Public pages `/mahasangram` (free Mock 1 sign-up: a NEW
  email is logged in with no email code; an existing email must log in) and
  `/mahasangram/[testId]/ranks` (name + district, stars for top 20). Revision Test Series
  (₹999, `revision-test-series`) = those 6 mocks + CA Revision 1-6 and Uttarakhand
  Revision 1-8 (100 Q each, existing 50-Q tests joined in pairs) + CSAT 5-6. `packages.metadata.returning_percent_off` (20) gives 20% off both at checkout
  to logged-in students owning another paid package (not Premium/Complete/Mentorship). `coupons.package_slugs`
  locks a code to packages. SQL: `supabase/schema-phase37-mock-mahasangram.sql` (times in
  UTC). Note: Full Mock 7-12 now open for Premium students only on their mock dates.
- **Final-month store (4 Nov, phase 38):** `supabase/schema-phase38-final-month-prices.sql`
  cuts prices till 29 Nov 11:59 pm (Crash Course ₹2,222, UK/National Crash Course ₹1,188,
  Complete Prelims Pack ₹3,299, Premium ₹1,399; old price shown struck through), gives
  Premium/Complete/Mentorship owners Revision + Mahasangram as separate products
  (`packages.metadata.included_with`, read by `getOwnedPackageIds`), sets the ₹500 upgrade
  (`metadata.upgrade_from`, priced in `src/lib/returningPrice.ts`) and removes the 14 revision
  tests from Premium (one targeted DELETE, on the owner's request). Pages: `/revision` (main,
  highlighted first in the navbar and app tab bar), `/mahasangram`; "Which one is for me?"
  (`src/components/final-month/WhichOne.tsx`) on Courses and Test Series; banner
  `src/components/FinalMonthBar.tsx` (shows only while a struck price exists, before 29 Nov).
  Dates live in `content/finalMonthSchedule.json`; timetable PDF
  `public/uploads/final-month-timetable.pdf` is rebuilt with
  `node scripts/make-final-month-timetable.mjs` (needs Playwright; prices printed are set
  at the top of the script). Admin → Lessons: video is optional, and an "Add notes-only
  lessons" button creates Video 1-50 lessons from the crash course plan so notes PDFs can be
  uploaded before the videos.
- **New dates (4 Nov, phase 40):** Revision Series runs 6-26 Nov (no test on 8 Nov Diwali or
  27-28 Nov); CSAT 5 and 6 share 20 and 24 Nov with a UK test. Mocks 5 and 6 moved to 22 and 25 Nov
  by `supabase/schema-phase40-mock-dates.sql`.
- **Final-month carousel banners (4 Nov, phase 41):** Revision (first, /revision) and All Uttarakhand Rank Challenge (second, /mahasangram), `public/banners/revision-*.webp` + `mahasangram-*.webp`
  (rebuild: `scripts/banners/make-final-month-banners.cjs`). Mock Mahasangram is sold as "All Uttarakhand Rank Challenge · Are you the next topper?".
  Test Series page: single test series are shown openly (no dropdown).
- **Warm-up Mock + early-bird (4 Nov, phase 42):** `supabase/schema-phase42-warmup-earlybird.sql`
  adds a free "Warm-up Mock" (copy of a Basic full mock, `tests.live_series = 'warmup'`), open
  till 11 Nov 11:59 pm with an instant, tentative rank list (`getWarmupTest` in `src/lib/liveMock.ts`;
  card on `/mahasangram`, no-OTP sign-up). Rank Challenge ₹399 till 11 Nov (founding price), then ₹499. Only the warm-up is free: all 6 live mocks are paid (Mock 1 was free before phase 42).
  Re-run phase 42 after question fixes so the warm-up copy picks them up.
- **Sale wording + validity (5 Nov, phase 46):** the founding-price label now reads "⚡ Last-minute sale · one-time offer ₹X till <date>, then ₹Y" (`formatFoundingLabel`). Every course is valid till 15 Jan 2027: `supabase/schema-phase46-validity-15-jan.sql` moves packages and running enrollments from 31 Dec to 15 Jan (only extends). Logins also last till 15 Jan.
- **Free mock popup (5 Nov, phase 45):** the old answer-writing popup (`LeadPopup`) is gone. `components/FreeMockPopup.tsx` shows to logged-out website visitors while the Warm-up Mock is open (12 s or exit intent; not on /mahasangram, tests, checkout, app). Each sign-up is saved in `mock_registrations` (run `supabase/schema-phase45-mock-registrations.sql`), then the student gets an account and goes to the warm-up. Admin → Free Mock Registrations lists them with call/WhatsApp and a CSV.
- **Rank Challenge contact list (4 Nov):** Admin → Students → "Rank Challenge list" downloads a CSV (name, mobile, email, district, warm-up status and score, live mocks taken, purchases) of everyone who signed up through the free form or took the warm-up or a live mock (`/api/admin/students/rank-challenge`).
- **BOOK10 (4 Nov, phase 39):** `supabase/schema-phase39-book10-code.sql` creates a private
  10% code for book buyers (WhatsApp broadcast), once per student, till 29 Nov, on every
  active package. Codes with `package_slugs` set are never shown in the site-wide offer
  bar or prefilled at checkout (`getActiveOffer` in `src/lib/coupons.ts`).

## Student report fixes (4 Nov)
- All 31 open reports (29 questions) reviewed: `test series questions/review/decisions/batch-45-student-reports-nov.csv`
  (git-ignored). Full Mock 7-12 and CSAT 5-6 had none. Loader `--apply` DONE (no flags; 4050 placed, none below target).
- **Done:** phase 43 run (Uttarakhand Revision 2, 3, 5, 7, 8 synced, Warm-up Mock = Full Mock 6, 12 dropped questions inactive).
- **Follow-up, loader `--apply` DONE (`batch-46`):** 17 broken Hindi explanations rewritten; pasted option text removed from
  `UKPCS-POL-STA-0013`; `UKPCS-UKGK-CH09-0161` replaced by `CH09-0022` in Uttarakhand CA + Budget (TEST_OVERRIDES.xlsx).
- **Owner still to do:** run `supabase/fix-phase44-replace-0161-block-flagged.sql` (CA Revision 6 swap; every flagged question
  not in a test goes inactive, so Telegram cannot post it), then resolve the 31 reports in Admin -> Reports.
- **To bring back a flagged question after phase 44:** clear its Review_Flag AND set `status` to active; the loader never changes status.
- **The loader does not update copied tests.** Revision tests and the Warm-up Mock are outside its 57 tests: a replacement
  needs an `array_replace` like phase 43 (text and answer-key fixes reach them by themselves, same question row).
- **The export hides CSAT reports** (CSAT questions are not in the workbooks): read `question_reports` directly too.
- **`apply-review-decisions` counts old flag-then-restore pairs as changes** (358 of them, no net effect): diff the workbooks
  against a backup to see the real changes.
- Could not verify outside the bank: first State Finance Commission chairman, the "Surat Kavi" pen name, Man Shah and Tibet.
  fsi.nic.in has a revoked certificate; ISFR 2023 district figures came from a public transcription that matches the bank.

## WhatsApp chat button (5 Nov)
- Green "Chat with us" button bottom-right on every page (icon only on phones),
  `src/components/WhatsAppButton.tsx`. It opens WhatsApp to the AiSensy number
  +91 83684 57598 with a ready message that names the page the visitor was on;
  chats arrive in AiSensy Live Chat. Plain wa.me link, no AiSensy script.
- Hidden during tests, at checkout and in admin pages. In the installed app it
  sits above the bottom tab bar. To change the number, edit `WHATSAPP_NUMBER`.

## Vercel free-tier usage (6 Nov)
- Vercel warned at 75% of the free plan's 1M function invocations. The owner
  chose to stay on the free plan for now (Pro, about $20/month, is the
  fallback if usage keeps climbing). Don't move hosting/DNS before 29 Nov.
- Test answers now save every 2 minutes (`AUTOSAVE_INTERVAL_MS` in
  `src/components/TestRunner.tsx`) instead of 0.8 s after every tap, plus on
  submit, tab hide/close and leaving the test page. Worst case a crashed
  phone loses up to 2 minutes of answers.
- Other big driver: the root layout reads the login cookie, so every page
  view is a server function call. Making public pages static is post-exam work.

## Open items (owner)
- [ ] **CSAT go-live (18 Oct):** loader `--apply` DONE (600 questions, CSAT 1-6
      filled). Still to do: run `supabase/fix-phase36-csat-test-series.sql`, then
      merge the CSAT pull request. Take CSAT 1 with a test account on a phone.
- [ ] **Test series review (3 Oct):** review done (see "Test series review
      done on the laptop"). Approve the dry run, run the loader `--apply` with
      the same flags, run `seed-phase26-rename-uk-topic-tests.sql`, resolve the
      6 reports in Admin → Reports. Supply Medium/Hard questions for History,
      Geography, Polity, Science and Uttarakhand current affairs.
- [ ] **Razorpay keys (28 Sep):** book / e-book payments failed with 401
      because they read a different, stale key pair. Now every payment reads
      `RAZORPAY_TEST_KEY_ID` + `RAZORPAY_TEST_KEY_SECRET` (live keys despite
      the name). Put the current live keys there in `.env.local` **and** in
      Vercel → Settings → Environment Variables, redeploy, then delete the old
      `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET` from Vercel. Deactivate the
      old Razorpay key once a real payment succeeds.
- [ ] Print book page (`/buy-book`) had an old key typed into its code; it now
      creates the order through `/api/create-book-order` (keys from Vercel).
      Test one real book payment after merging.
- [ ] Site sometimes froze (no scrolling on any page until a full reload).
      Likely Razorpay checkout leaving `overflow:hidden` on the page;
      `ScrollUnlock` now clears it on every page change. Report if it recurs.
- [ ] Android app Phase 2: account verified, app created and v1.0.0 (new
      logo, rebuilt with the SAME keystore) uploaded to Internal testing
      (7 Oct). `public/.well-known/assetlinks.json` now has both fingerprints:
      Play app signing key (B5:6A:…) and the upload key (52:52:…).
      Next: store listing (add the "not affiliated with UKPSC" line), app
      content forms, App access = the reviewer login (`REVIEWER_EMAIL` +
      `REVIEWER_CODE` in Vercel, see PROGRESS env vars; after its first
      login run `supabase/seed-phase28-play-reviewer-access.sql` so it sees
      all paid content), closed test
      with 12+ testers for 14 days (personal account), then production.
      Payments: consumption-only (Google Play India): inside the app every
      Buy button, the checkout form, the e-book buy form and the offer bar
      are hidden and a neutral "Purchases aren't available in the app" note
      shows (no link to the website: Play forbids steering). App detection:
      inline script in layout.tsx sets <html data-app> from `?source=app` or
      the android-app:// referrer (sessionStorage); CSS `.web-only` /
      `.app-only` in globals.css. The print book stays buyable (physical). Keep the
      PWABuilder zips (signing key) in two safe places, never in the repo.
- [ ] **Run `supabase/fix-phase23-store-uttarakhand-crash-course.sql`**
      in the Supabase SQL Editor (repairs the hand-added rows: wrong prices
      ₹1,89,900 / ₹3,99,900, and the Premium Test Series bullet points).
- [ ] Uttarakhand Crash Course: add its 25 lessons in Admin → Video Lessons
      (pick the course in the drop-down; the same YouTube links as in the
      Crash Course) and share the Google Meet links for its 3 live sessions.
- [ ] **Run the loader `--apply`** if the last Free Sample Mock fixes and
      swaps aren't live yet, then take the free test on a phone with a
      non-buyer account.
- [ ] Merge any open pull requests on GitHub (check the Pull requests tab).
- [ ] **Resend:** free tier is 100 emails/day (login codes, receipts,
      backup). Upgrade to Pro (~$20/month) if sales grow, or add a backup
      email provider.
- [ ] **Delete the old Netlify project** (app.netlify.com → ukpscdecoded →
      Project configuration → Delete). Its old deploy previews still contain
      the e-book PDF.
- [ ] **By 5 Oct:** upload the strategy video (Unlisted) and add it as Lesson 1.
- [ ] YouTube: website link on the channel and in the top 10 video
      descriptions; Search Console → Pages check around 4 Oct.
- [ ] Mentorship: add the Google Meet link in Admin → Mentorship.
- [ ] Turn off the 100% test coupon if still active.

## Open items (code / content)
- [ ] Crash-course calendar (`content/crashCoursePlan.json`) titles synced
      with `VIDEO_STATUS.md` on 5 Oct; keep it in step when slots change.
- [ ] **Android app** — Phase 1 code done (above); next: flow checks in
      the installed app, then Phase 2 in `APP_PLAN.md`.
- [ ] SEO content pages (syllabus 2026, previous-year papers, exam date,
      cutoff analysis) as articles — needs official facts from the owner.
- [ ] Audit re-flags rows already reviewed as OK; add an "Audit_Note = OK"
      column the audit skips.
- [ ] Spare (unused) questions flagged by the audit: review so bad ones are
      never picked as replacements.
- [ ] Demo videos on course pages (`metadata.demo_videos`, see
      `supabase/seed-phase15-course-pages.sql`), course images, CSAT tests.

## How-tos
- **Question fix:** edit the workbook → dry run → check → `--apply`
  (see `CLAUDE.md`). A live question can be switched off at once with
  `update questions set status='inactive', deactivated_at=now() where question_id='…';`
- **Curate a test by hand:** add a row to `TEST_OVERRIDES.xlsx` (sheet
  Overrides: Test, Remove_ID, Add_ID) → dry run shows "Hand-picked swaps".
- **Audit:** `npx.cmd --yes tsx scripts/audit-question-bank.mts` →
  `test series questions/QUESTION_AUDIT.xlsx`.
- **Student reports:** Admin → Reports; deactivate or fix, then re-run the loader.
- **New lesson video:** Admin → Video Lessons (YouTube link must be Unlisted,
  embedding allowed).
- **Prices / course text:** SQL on the `packages` table (see the seed-phase
  files for examples); the founding price ends on 5 Oct 2026 (`packages.founding_ends_at`); the "till 5 October" label on price cards reads that date, so changing it in SQL is enough.
