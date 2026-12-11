-- UKPSC Decoded — Phase 52: Upper PCS 2027 Test Series keeps only CSAT 1-6
-- Owner's decision (9 Dec 2026): the 12 "CSAT Sectional" tests belong only to the
-- Lower PCS products. The Upper PCS 2027 Test Series (premium-test-series) keeps
-- the six CSAT tests of 100 questions (CSAT 1-6). Undoes part 6 of phase 49.
--
-- Note: this one step removes LINK rows (package_tests) on purpose, because the owner
-- asked for the tests to be taken out of the Upper course. No test, question or
-- student attempt is deleted; the sectionals stay in lower-pcs-csat-tests and
-- lower-pcs-test-series. Safe to run more than once.

delete from package_tests pt
using packages p, tests t
where pt.package_id = p.id
  and pt.test_id = t.id
  and p.slug = 'premium-test-series'
  and t.test_name like 'CSAT Sectional %';

-- Fix the counts and the text phase 49 added.
update packages set
  total_tests = (select count(*) from package_tests pt where pt.package_id = packages.id),
  highlights = (
    select coalesce(jsonb_agg(
             case when h #>> '{}' like '%CSAT sectional%'
                  then to_jsonb('All GS topics + CSAT: 6 CSAT tests of 100 questions'::text)
                  else h end), '[]'::jsonb)
    from jsonb_array_elements(coalesce(packages.highlights, '[]'::jsonb)) h),
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'card_tagline', 'All GS topics + CSAT: full mocks, subject tests, current affairs and 6 CSAT tests'),
  updated_at = now()
where slug = 'premium-test-series';

-- Check: should show 6 CSAT tests (CSAT 1 to CSAT 6), all with 100 questions.
select t.test_name, coalesce(array_length(t.question_ids, 1), 0) as questions
from package_tests pt
join packages p on p.id = pt.package_id
join tests t on t.id = pt.test_id
where p.slug = 'premium-test-series' and t.test_name ilike 'CSAT%'
order by t.test_name;
