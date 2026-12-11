-- UKPSC Decoded — Phase 55 (11 Dec 2026): TRI Full Length Tests 1-3 with live rank lists.
-- Safe to re-run: UPDATEs only. No DROP / DELETE / TRUNCATE. No new columns
-- (uses tests.live_series / release_at / rank_until / result_at from phase 37).
--
-- Run order: first the three question files (TRI FLT 1, 2, 3 upload.sql, kept outside git
-- because they hold question data), then this file, then merge the pull request.
--
-- What it does:
--   * The 3 TRI placeholder tests (phase 47, "TRI Pattern Mock 1-3") become
--     "TRI Full Length Test 1-3": 200 questions, 3 hours, 1/4 negative marking.
--   * All three are open now and stay open till 30 June 2027.
--   * Rank list (same rules as the Lower PCS FLTs): each student's FIRST attempt is ranked,
--     the rank shows straight after submitting and changes as more students take the test;
--     retests are practice.
--   * Package wording: "pattern mocks" -> "Full Length Tests with live rank lists".

update tests t set
  test_name = v.name,
  live_series = 'tri-flt',
  release_at = '2026-12-11 00:00:00+00',
  rank_until = '2027-06-30 18:29:59+00',   -- 30 June 2027, 11:59 pm IST
  result_at = null,                         -- result and rank straight after submitting
  updated_at = now()
from (values
  ('903e3e6e-df32-445e-b525-ed71e18838c7', 'TRI Full Length Test 1'),
  ('0b854d3a-1fc8-4b2e-a76b-49df86371950', 'TRI Full Length Test 2'),
  ('1259ccf8-aa16-4770-838f-1e28e3d782da', 'TRI Full Length Test 3')
) as v(id, name)
where t.id = v.id::uuid;

update packages set
  package_name = 'TRI Add-on: Full Length Tests',
  updated_at = now()
where slug = 'tri-addon-tests';

update packages set
  highlights = replace(replace(highlights::text,
    '3 TRI pattern GS mocks (200 Q, 3 h)', '3 TRI Full Length Tests (200 Q, 3 h) with live rank lists'),
    '3 TRI pattern GS mocks', '3 TRI Full Length Tests with live rank lists')::jsonb,
  description = replace(description, '3 TRI pattern GS mocks', '3 TRI Full Length Tests'),
  metadata = case when metadata ? 'card_tagline'
    then jsonb_set(metadata, '{card_tagline}', to_jsonb(replace(metadata->>'card_tagline', '3 TRI pattern mocks', '3 TRI Full Length Tests with live rank lists')))
    else metadata end,
  updated_at = now()
where slug in ('tri-addon', 'three-exam-complete');

-- ========== Check ==========
-- select test_name, live_series, cardinality(question_ids) as questions, total_questions, duration_minutes
-- from tests where live_series = 'tri-flt' order by test_name;
-- select slug, package_name, highlights, metadata->>'card_tagline' from packages where slug like 'tri-addon%' or slug = 'three-exam-complete';
