-- UKPSC Test Platform — Phase 50: two land-revenue questions flagged (5 Dec 2026)
-- Safe to re-run. No DROP / DELETE / TRUNCATE.
-- Run AFTER the loader --apply of 5 Dec 2026 (already done).
--
-- Review_Flag added in MERGED_QUESTION_BANK_v2.xlsx:
--   UKPCS-UKGK-CH00-0090  wrong: says the Zamindari Abolition Act came in 2021 (it is 1950; 2021 was an amendment)
--   UKPCS-UKGK-CH04-0004  outdated: says revenue police still runs in large parts of the state
--                         (High Court ordered it ended Jan 2018; regular police after 2022)
--
-- 1. The loader replaced CH04-0004 with CH04-0116 in Full Mock 6. The Warm-up Mock (free) is a copy
--    of Full Mock 6 outside the loader, so it gets the same swap here.
-- 2. Both flagged questions are set inactive if they are in no test, so the Telegram daily quiz
--    (active questions in no test) cannot post them.
--
-- A student's past attempt keeps its own question list, so old results are not affected.

-- ========== 1. Warm-up Mock (free): CH04-0004 -> CH04-0116 ==========
with resolved as (
  select o.id as old_id, n.id as new_id
  from questions o, questions n
  where o.question_id = 'UKPCS-UKGK-CH04-0004' and n.question_id = 'UKPCS-UKGK-CH04-0116'
)
update tests t set
  question_ids = array_replace(t.question_ids, r.old_id, r.new_id),
  updated_at = now()
from resolved r
where t.test_name = 'Warm-up Mock (free)'
  and r.old_id = any(t.question_ids)
  and not (r.new_id = any(t.question_ids));

-- ========== 2. Flagged questions: inactive (only if in no test) ==========
update questions q set
  status = 'inactive',
  deactivated_at = now(),
  updated_at = now()
where coalesce(q.status, 'active') <> 'inactive'
  and not exists (select 1 from tests t where q.id = any(t.question_ids))
  and q.question_id in ('UKPCS-UKGK-CH00-0090', 'UKPCS-UKGK-CH04-0004');

-- ========== Check: CH00-0090 and CH04-0004 inactive with in_tests = 0; CH04-0116 active and in Full Mock 6 + Warm-up ==========
select q.question_id, q.status,
       (select count(*) from tests t where q.id = any(t.question_ids)) as in_tests
from questions q
where q.question_id in ('UKPCS-UKGK-CH00-0090', 'UKPCS-UKGK-CH04-0004', 'UKPCS-UKGK-CH04-0116');
