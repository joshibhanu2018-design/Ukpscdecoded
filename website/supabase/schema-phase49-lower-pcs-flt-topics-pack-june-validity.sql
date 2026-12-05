-- UKPSC Decoded — Phase 49 (5 Dec 2026): Lower PCS FLT pack, Special Topics Pack,
-- a fuller upgrade for Upper PCS students, CSAT in the Upper PCS test series,
-- and validity extended to 30 June 2027.
-- Safe to re-run: guarded INSERTs and UPDATEs only. No DROP / DELETE / TRUNCATE.
-- Run the whole file in Supabase -> SQL Editor BEFORE merging the pull request.
--
--  1. Validity: every product valid till 30 April 2027 (all Lower PCS / RO-ARO / TRI /
--     CSAT / CA / Solo products) now runs till 30 June 2027, for new AND existing buyers.
--  2. NEW  lower-pcs-flt             Lower PCS 10 Full Length Tests     ₹549 (₹799) till 27 Dec
--  3. NEW  lower-pcs-special-videos  Lower PCS special classes (orientation, land revenue,
--                                    computer). Not sold alone; part of the packs below.
--  4. NEW  lower-pcs-topics-pack     Lower PCS Special Topics Pack      ₹1,499 (₹1,999) till 27 Dec
--          = 10 FLT + CSAT classes & tests + Current Affairs 2026 videos + special classes.
--          For anyone who doesn't want the full Lower PCS Complete.
--  5. lower-pcs-tests-csat-upgrade -> "Lower PCS Full Upgrade" for Premium / Complete Prelims
--     Pack / Mentorship owners: whole Lower PCS Test Series (incl. 10 FLT) + CSAT classes &
--     tests + CA 2026 videos + special classes, ₹999 (was ₹749 with less inside).
--     Shown at the top of their "My Courses".
--  6. Upper PCS 2027 Test Series (premium-test-series) also gets the 12 CSAT sectionals,
--     so it has all GS topics + CSAT. Upper PCS 2027 Complete gets them through it.

-- ===================================================================
-- 1. Validity -> 30 June 2027
-- ===================================================================
-- 1a. Existing buyers first (enrollments of products that end on 30 April 2027).
update enrollments e set access_valid_till = '2027-06-30'
from packages p
where p.id = e.package_id
  and p.access_valid_till = '2027-04-30'
  and e.access_valid_till is not null
  and e.access_valid_till < '2027-06-30';

-- 1b. Same for owners of the upgrade combo and Solo packs that may differ (re-run safe).
update enrollments e set access_valid_till = '2027-06-30'
from packages p
where p.id = e.package_id
  and p.slug in ('lower-pcs-complete','lower-pcs-crash-course','lower-pcs-test-series','three-exam-complete',
                 'tri-addon','tri-addon-videos','tri-addon-tests','lower-pcs-csat','lower-pcs-csat-classes',
                 'lower-pcs-csat-tests','lower-pcs-tests-csat-upgrade','current-affairs-2026','ca-2026-videos',
                 'uttarakhand-gk-pack','lower-pcs-flt','lower-pcs-topics-pack','lower-pcs-special-videos')
  and e.access_valid_till is not null
  and e.access_valid_till < '2027-06-30';

-- 1c. The products themselves, and their wording.
update packages set
  access_valid_till = '2027-06-30',
  description = replace(description, '30 April 2027', '30 June 2027'),
  highlights  = replace(highlights::text, '30 April 2027', '30 June 2027')::jsonb,
  faq         = replace(coalesce(faq, '[]'::jsonb)::text, '30 April 2027', '30 June 2027')::jsonb,
  updated_at = now()
where access_valid_till = '2027-04-30'
   or slug in ('lower-pcs-complete','lower-pcs-crash-course','lower-pcs-test-series','three-exam-complete',
               'tri-addon','tri-addon-videos','tri-addon-tests','lower-pcs-csat','lower-pcs-csat-classes',
               'lower-pcs-csat-tests','lower-pcs-tests-csat-upgrade','current-affairs-2026','ca-2026-videos',
               'uttarakhand-gk-pack');

-- ===================================================================
-- 2-4. New packages (create if missing)
-- ===================================================================
insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), v.name, v.price, v.ptype, true, v.slug, now(), now()
from (values
  ('lower-pcs-flt',            'Lower PCS 10 Full Length Tests',   799, 'test_series'),
  ('lower-pcs-special-videos', 'Lower PCS Special Classes',        499, 'video_course'),
  ('lower-pcs-topics-pack',    'Lower PCS Special Topics Pack',   1999, 'combo_bundle')
) as v(slug, name, price, ptype)
where not exists (select 1 from packages p where p.slug = v.slug);

update packages set
  is_active = true, access_valid_till = '2027-06-30', validity_days = null,
  seats_total = null, discount_percentage = null, original_price = null,
  curriculum = '[]'::jsonb, updated_at = now()
where slug in ('lower-pcs-flt', 'lower-pcs-special-videos', 'lower-pcs-topics-pack');

-- 2. Lower PCS 10 Full Length Tests
update packages set
  package_name = 'Lower PCS 10 Full Length Tests',
  package_type = 'test_series',
  price = 799, regular_price = 799, founding_price = 549,
  founding_ends_at = '2026-12-27 23:59:59+05:30',
  sort_order = 4,
  total_tests = 10,
  description = '10 Full Length Tests on the exact UKPSC Lower PCS 2026 pattern (27 Dec), also for RO/ARO Prelims
150 questions, 2 hours, 1/4 negative marking: 100 General Studies + 50 General Aptitude
About half the GS questions from Uttarakhand, like the real paper
English + Hindi, with explanations and analysis after every test
Valid till 30 June 2027',
  highlights = '["10 Full Length Tests (150 Q, 2 hours)", "Exact Lower PCS pattern: 100 GS + 50 Aptitude", "1/4 negative marking, like the real exam", "English + Hindi with explanations", "Also for RO/ARO Prelims", "Valid till 30 June 2027"]'::jsonb,
  faq = '[{"question":"How is this different from the Lower PCS & RO/ARO Test Series?","answer":"This pack has only the 10 Full Length Tests. The full Test Series (₹1,299) has these 10 plus Uttarakhand, subject-wise, current affairs and CSAT sectional tests, so you can fix weak topics one by one."},{"question":"When do the tests open?","answer":"Tests already released open the day you buy. The rest are added on schedule before 27 December and appear in My Courses automatically."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'exam_tab', 'lower', 'listed', true,
    'card_title', 'Lower PCS 10 Full Length Tests',
    'card_tagline', '10 full mocks on the exact Lower PCS pattern: 100 GS + 50 Aptitude',
    'separate_total', false)
where slug = 'lower-pcs-flt';

insert into package_tests (package_id, test_id, test_order)
select p.id, t.id, v.n
from (values
  (1, 'bc9f9ecf-ee76-49b3-82b7-4e115d2b6195'), (2, '9836e876-0146-41e3-8daf-def58646d656'),
  (3, '9fa0a76f-2d2f-4ae3-97a8-e8c0e6ef5416'), (4, '65fe6031-aee0-4214-b322-1d752b84a1f9'),
  (5, 'dbc2257c-b004-4866-9724-a3991d60e2b8'), (6, 'ae82fd97-946a-437a-a038-51704d018f05'),
  (7, '74647c1b-e657-49b5-9456-2268408f709a'), (8, '1db770c5-0b42-4cc5-b799-7f5f60f8226f'),
  (9, 'c9b2591a-9a76-4c02-91a1-19bdae4c5d04'), (10, '8a07695b-c797-4e45-b501-9d31c0685661')
) as v(n, tid)
join tests t on t.id = v.tid::uuid
join packages p on p.slug = 'lower-pcs-flt'
where not exists (select 1 from package_tests x where x.package_id = p.id and x.test_id = t.id);

-- 3. Lower PCS Special Classes (lessons come from the Lower PCS Crash Course by title:
--    orientation, land revenue, computer operation; see src/lib/course-subsets.ts)
update packages set
  package_name = 'Lower PCS Special Classes',
  package_type = 'video_course',
  price = 499, regular_price = null, founding_price = null, founding_ends_at = null,
  sort_order = 96,
  description = 'Classes made only for Lower PCS / RO-ARO: orientation, Uttarakhand land revenue & management, computer operation basics
Valid till 30 June 2027',
  highlights = '["Lower PCS orientation", "Uttarakhand Land Revenue & Management", "Computer Operation Basics", "Valid till 30 June 2027"]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('exam_tab', 'lower', 'listed', false,
    'card_title', 'Lower PCS Special Classes', 'separate_total', false)
where slug = 'lower-pcs-special-videos';

-- 4. Lower PCS Special Topics Pack
update packages set
  package_name = 'Lower PCS Special Topics Pack',
  package_type = 'combo_bundle',
  price = 1999, regular_price = 1999, founding_price = 1499,
  founding_ends_at = '2026-12-27 23:59:59+05:30',
  sort_order = 5,
  description = 'Only what Lower PCS / RO-ARO asks beyond general GS, for students who already study GS elsewhere or bought another test series
10 Lower PCS Full Length Tests (100 GS + 50 Aptitude)
CSAT: 14 classes + CSAT tests (reasoning + arithmetic)
Current Affairs 2026 videos
Special classes: orientation, Uttarakhand land revenue, computer operation
Valid till 30 June 2027',
  highlights = '["10 Lower PCS Full Length Tests", "CSAT: 14 classes + CSAT tests", "Current Affairs 2026 videos", "Land revenue, computer & orientation classes", "For Lower PCS + RO/ARO", "Valid till 30 June 2027"]'::jsonb,
  faq = '[{"question":"Special Topics Pack or Lower PCS Complete?","answer":"Complete (₹3,599) has the full Crash Course for every GS topic plus the full Test Series. The Special Topics Pack is for students who already have GS covered and want only full mocks, CSAT, current affairs and the Lower PCS-only topics."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'exam_tab', 'lower', 'listed', true,
    'card_title', 'Lower PCS Special Topics Pack',
    'card_tagline', '10 Full Length Tests + CSAT classes & tests + CA 2026 videos + land revenue & computer',
    'separate_total', 2297)
where slug = 'lower-pcs-topics-pack';

-- ===================================================================
-- 5. Lower PCS Full Upgrade for Upper PCS students (₹999)
-- ===================================================================
update packages set
  package_name = 'Lower PCS Full Upgrade (Upper PCS students)',
  description = 'For students who already have the Premium Test Series, Complete Prelims Pack or Mentorship
Lower PCS & RO/ARO Test Series: 10 Lower PCS Full Length Tests + all Lower PCS tests
CSAT for Lower PCS / RO-ARO: 14 classes + CSAT tests
Current Affairs 2026 videos
Special classes: orientation, Uttarakhand land revenue, computer operation
Valid till 30 June 2027',
  highlights = '["Lower PCS & RO/ARO Test Series incl. 10 Full Length Tests", "CSAT: 14 classes + CSAT tests", "Current Affairs 2026 videos", "Land revenue, computer & orientation classes", "₹999 for Premium / Complete Pack students", "Valid till 30 June 2027"]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'card_title', 'Lower PCS Full Upgrade',
    'card_tagline', 'Lower PCS tests + CSAT + CA 2026 + special classes',
    'upgrade_from', jsonb_build_object('premium-test-series', 999, 'complete-prelims-pack', 999, 'prelims-mentorship', 999)),
  updated_at = now()
where slug = 'lower-pcs-tests-csat-upgrade';

insert into package_includes (combo_package_id, included_package_id)
select c.id, i.id
from (values
  ('lower-pcs-topics-pack',        'lower-pcs-flt'),
  ('lower-pcs-topics-pack',        'lower-pcs-csat'),
  ('lower-pcs-topics-pack',        'lower-pcs-csat-classes'),
  ('lower-pcs-topics-pack',        'lower-pcs-csat-tests'),
  ('lower-pcs-topics-pack',        'ca-2026-videos'),
  ('lower-pcs-topics-pack',        'lower-pcs-special-videos'),
  ('lower-pcs-tests-csat-upgrade', 'ca-2026-videos'),
  ('lower-pcs-tests-csat-upgrade', 'lower-pcs-special-videos')
) as v(combo, inc)
join packages c on c.slug = v.combo
join packages i on i.slug = v.inc
where not exists (
  select 1 from package_includes pi where pi.combo_package_id = c.id and pi.included_package_id = i.id
);

-- ===================================================================
-- 6. CSAT sectionals in the Upper PCS 2027 Test Series
-- ===================================================================
insert into package_tests (package_id, test_id, test_order)
select p.id, t.id,
       coalesce((select max(test_order) from package_tests x where x.package_id = p.id), 0)
         + row_number() over (order by length(t.test_name), t.test_name)
from packages p
join tests t on t.subject = 'CSAT' and t.test_name like 'CSAT Sectional %'
where p.slug = 'premium-test-series'
  and not exists (select 1 from package_tests x where x.package_id = p.id and x.test_id = t.id);

update packages set
  total_tests = (select count(*) from package_tests pt where pt.package_id = packages.id),
  highlights = case when highlights::text like '%CSAT sectional%' then highlights
                    else coalesce(highlights, '[]'::jsonb) || '["All GS topics + CSAT: CSAT 1-6 and 12 CSAT sectional tests"]'::jsonb end,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'card_tagline', 'All GS topics + CSAT: full mocks, subject tests, current affairs and 18 CSAT tests'),
  updated_at = now()
where slug = 'premium-test-series';

-- ===================================================================
-- Checks
-- ===================================================================
-- A. New/changed products, prices and validity
select slug, package_name, price, founding_price, access_valid_till, metadata->>'listed' listed,
       metadata->'upgrade_from' upgrade_from,
       (select count(*) from package_tests pt where pt.package_id = p.id) tests
from packages p
where slug in ('lower-pcs-flt','lower-pcs-topics-pack','lower-pcs-special-videos','lower-pcs-tests-csat-upgrade',
               'premium-test-series','lower-pcs-complete','lower-pcs-test-series')
order by sort_order;
-- B. Anything still ending 30 April 2027 (should be 0 rows)
-- select slug, access_valid_till from packages where access_valid_till = '2027-04-30';
-- C. Which special classes the new course will show (titles in the Lower PCS Crash Course)
-- select l.title from lessons l join packages p on p.id = l.package_id and p.slug = 'lower-pcs-crash-course'
-- where l.title ~* 'orientation|land revenue|computer operation' order by l.sort_order;
