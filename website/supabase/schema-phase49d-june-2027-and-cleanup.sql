-- UKPSC Decoded — Phase 49d (5 Dec 2026, owner's call)
-- Safe to re-run: UPDATEs only. No DROP / DELETE / TRUNCATE. Nobody loses access.
--
--  1. Every course and every buyer's access lasts at least till 30 June 2027.
--     Products/enrollments that already run longer (Upper PCS 2027 = 31 Dec 2027) are not shortened.
--  2. Upper PCS 2026 products stop selling: Revision Test Series and Mock Mahasangram
--     (buyers keep access, now till 30 June 2027).
--  3. 3-Exam Complete shows only on the TRI page, not on the Lower PCS page.

-- 1a. Buyers (active enrollments ending before 30 June 2027)
update enrollments set access_valid_till = '2027-06-30'
where access_valid_till is not null and access_valid_till < '2027-06-30';

-- 1b. Products
update packages set
  access_valid_till = '2027-06-30',
  description = regexp_replace(description, '(Valid|valid|Access|access) till [0-9]{1,2} [A-Za-z]+ 202[67]', '\1 till 30 June 2027', 'g'),
  highlights  = regexp_replace(coalesce(highlights, '[]'::jsonb)::text, '(Valid|valid|Access|access) till [0-9]{1,2} [A-Za-z]+ 202[67]', '\1 till 30 June 2027', 'g')::jsonb,
  updated_at = now()
where access_valid_till is not null and access_valid_till < '2027-06-30';

-- 1c. Upper PCS 2027 products run till 31 Dec 2027 but some texts still say 2026
update packages set
  description = replace(description, '31 December 2026', '31 December 2027'),
  highlights  = replace(coalesce(highlights, '[]'::jsonb)::text, '31 December 2026', '31 December 2027')::jsonb,
  updated_at = now()
where access_valid_till = '2027-12-31';

-- 2. Stop selling Upper PCS 2026 products
update packages set
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('listed', false),
  updated_at = now()
where slug in ('revision-test-series', 'mock-mahasangram');

-- 3. 3-Exam Complete: TRI page only
update packages set
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('exam_tab', 'tri'),
  updated_at = now()
where slug = 'three-exam-complete';

-- Check: what each exam page lists now, with validity
select metadata->>'exam_tab' page, slug, package_name, price, founding_price, access_valid_till
from packages
where is_active and coalesce(metadata->>'listed', 'true') = 'true'
order by metadata->>'exam_tab', sort_order;
-- Should be 0:
-- select count(*) from enrollments where access_valid_till < '2027-06-30';
