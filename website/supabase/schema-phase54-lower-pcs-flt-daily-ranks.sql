-- UKPSC Decoded — Phase 54 (10 Dec 2026): Lower PCS 10 Full Length Tests,
-- one opens every day + a live rank list for each test.
-- Safe to re-run: UPDATEs only. No DROP / DELETE / TRUNCATE. No new columns
-- (uses tests.live_series / release_at / rank_until / result_at from phase 37).
-- Run the whole file in Supabase -> SQL Editor BEFORE merging the pull request.
--
-- What it does:
--   * FLT 1 opens 10 Dec, FLT 2 on 11 Dec ... FLT 10 on 19 Dec, each at 8:00 am IST.
--     20-26 Dec is left for revision; the exam is Sun 27 Dec.
--   * Once a test opens it STAYS open (till 30 June 2027, for RO/ARO too).
--     Students who join late can take every test that has opened.
--   * Rank list: every student's FIRST attempt is ranked, at any time. The result and
--     the rank show straight after submitting and change as more students take the test.
--     Retests are practice and never change the rank.
--   * A test that a student has ALREADY attempted is never locked again: it keeps
--     (or gets) an opening time no later than its first attempt, so nobody loses a test
--     or a rank.
--
-- Times are in UTC (IST minus 5:30): 02:30 UTC = 8:00 am IST.
-- To move a test, change its date below and run the file again.

update tests t set
  live_series = 'lower-flt',
  release_at = case
    when fa.first_start is not null then least(fa.first_start, v.opens::timestamptz)
    else v.opens::timestamptz
  end,
  rank_until = '2027-06-30 18:29:59+00',   -- 30 June 2027, 11:59 pm IST
  result_at = null,                         -- result and rank straight after submitting
  updated_at = now()
from (values
  ('bc9f9ecf-ee76-49b3-82b7-4e115d2b6195',  1, '2026-12-10 02:30:00+00'),
  ('9836e876-0146-41e3-8daf-def58646d656',  2, '2026-12-11 02:30:00+00'),
  ('9fa0a76f-2d2f-4ae3-97a8-e8c0e6ef5416',  3, '2026-12-12 02:30:00+00'),
  ('65fe6031-aee0-4214-b322-1d752b84a1f9',  4, '2026-12-13 02:30:00+00'),
  ('dbc2257c-b004-4866-9724-a3991d60e2b8',  5, '2026-12-14 02:30:00+00'),
  ('ae82fd97-946a-437a-a038-51704d018f05',  6, '2026-12-15 02:30:00+00'),
  ('74647c1b-e657-49b5-9456-2268408f709a',  7, '2026-12-16 02:30:00+00'),
  ('1db770c5-0b42-4cc5-b799-7f5f60f8226f',  8, '2026-12-17 02:30:00+00'),
  ('c9b2591a-9a76-4c02-91a1-19bdae4c5d04',  9, '2026-12-18 02:30:00+00'),
  ('8a07695b-c797-4e45-b501-9d31c0685661', 10, '2026-12-19 02:30:00+00')
) as v(id, flt, opens)
left join (
  select test_id, (min(start_time) at time zone 'UTC') - interval '1 minute' as first_start   -- start_time is stored in UTC
  from attempts
  group by test_id
) fa on fa.test_id = v.id::uuid
where t.id = v.id::uuid;

-- Package wording (Lower PCS 10 Full Length Tests): timetable + rank list.
update packages set
  description = 'Lower PCS 10 Full Length Tests (FLT), on the exact UKPSC Lower PCS pattern (exam 27 Dec), also for RO/ARO Prelims
Built on the latest pattern: the Lower PCS 2025 and Upper PCS 2026 papers
One new test opens every day: FLT 1 on 10 Dec ... FLT 10 on 19 Dec (8 am). Once open, a test stays open
Live rank list for every test: see your rank, score and the toppers among all students
150 questions, 2 hours, 1/4 negative marking: 100 General Studies + 50 General Aptitude
English + Hindi, with explanations and analysis after every test
Valid till 30 June 2027',
  highlights = '["10 Full Length Tests (150 Q, 2 hours)", "Latest pattern: Lower PCS 2025 + Upper PCS 2026 papers", "One new test every day, 10-19 Dec", "Live rank list: your rank among all students", "Exact Lower PCS pattern: 100 GS + 50 Aptitude", "English + Hindi with explanations", "Valid till 30 June 2027"]'::jsonb,
  faq = '[{"question":"When do the tests open?","answer":"FLT 1 opens on 10 December and one more opens every day at 8 am, so FLT 10 opens on 19 December. Once a test opens it stays open, so if you join late you can take all the tests that have opened."},{"question":"How does the rank list work?","answer":"Your first attempt at each test is ranked against every student who took that test. You see your rank right after submitting, and it changes as more students take the test. Retests are for practice and do not change your rank."},{"question":"How is this different from the Lower PCS & RO/ARO Test Series?","answer":"This pack has only the 10 Full Length Tests. The full Test Series has these 10 plus Uttarakhand, subject-wise, current affairs and CSAT sectional tests, so you can fix weak topics one by one."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'card_tagline', '10 full mocks, one a day from 10 Dec, with a live rank list'),
  updated_at = now()
where slug = 'lower-pcs-flt';

-- Lower PCS & RO/ARO Test Series: the same "latest pattern" line at the top (added once).
update packages set
  description = 'Built on the latest pattern: the Lower PCS 2025 and Upper PCS 2026 papers' || chr(10) || coalesce(description, ''),
  highlights = '["Latest pattern: Lower PCS 2025 + Upper PCS 2026 papers"]'::jsonb || coalesce(highlights, '[]'::jsonb),
  updated_at = now()
where slug = 'lower-pcs-test-series'
  and coalesce(description, '') not like '%Upper PCS 2026 papers%';

-- ========== Check ==========
-- select test_name, live_series, release_at at time zone 'Asia/Kolkata' as opens_ist,
--        cardinality(question_ids) as questions,
--        (select count(distinct user_id) from attempts a where a.test_id = tests.id) as students
-- from tests where live_series = 'lower-flt' order by release_at;
