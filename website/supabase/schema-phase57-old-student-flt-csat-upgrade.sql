-- UKPSC Decoded — Phase 57 (13 Dec 2026): ₹799 upgrade for old students
-- Safe to re-run: guarded INSERTs and UPDATEs only. No DROP / DELETE / TRUNCATE.
-- Run the whole file once in Supabase -> SQL Editor, BEFORE merging the pull request.
--
-- New product "Lower PCS FLT + CSAT Tests (old student upgrade)":
--   Lower PCS 10 Full Length Tests (lower-pcs-flt) + CSAT Test Series, 18 tests (lower-pcs-csat-tests)
--   ₹799 for anyone who already bought ANY paid course or test series on the site
--   (Upper PCS test series, Premium, Revision, crash courses, ...). Separately ₹1,048.
-- Not listed on the website. It appears at the top of "My Courses" for old students
-- who don't already have the FLTs or the CSAT tests. Nobody else can buy it
-- (metadata.buyers_only, checked at checkout on the server).

insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), 'Lower PCS FLT + CSAT Tests (old student upgrade)', 1048, 'combo_bundle', true,
       'lower-pcs-flt-csat-upgrade', now(), now()
where not exists (select 1 from packages where slug = 'lower-pcs-flt-csat-upgrade');

update packages set
  package_name = 'Lower PCS FLT + CSAT Tests (old student upgrade)',
  package_type = 'combo_bundle',
  price = 1048, regular_price = null, founding_price = null, founding_ends_at = null,
  is_active = true,
  access_valid_till = '2027-06-30',
  validity_days = null,
  seats_total = null,
  discount_percentage = null,
  original_price = null,
  sort_order = 96,
  curriculum = '[]'::jsonb,
  faq = '[]'::jsonb,
  description = 'Only for students who already bought a UKPSC Decoded course or test series
Lower PCS 10 Full Length Tests on the exact Lower PCS pattern, with live rank lists
CSAT Test Series: 18 General Aptitude tests
Valid till 30 June 2027',
  highlights = '["Lower PCS 10 Full Length Tests with live rank lists", "CSAT Test Series: 18 aptitude tests", "₹799 for our existing students", "Valid till 30 June 2027"]'::jsonb,
  metadata = (coalesce(metadata, '{}'::jsonb) - 'upgrade_from' - 'returning_percent_off') || jsonb_build_object(
    'exam_tab', 'lower', 'listed', false,
    'card_title', 'Lower PCS FLT + CSAT Tests',
    'card_tagline', 'Old student upgrade: 10 FLTs + 18 CSAT tests',
    'separate_total', false,
    'returning_price', 799,
    'returning_excludes', '[]'::jsonb,
    'buyers_only', true,
    'buyer_price_label', 'Old student upgrade price'),
  updated_at = now()
where slug = 'lower-pcs-flt-csat-upgrade';

insert into package_includes (combo_package_id, included_package_id)
select c.id, i.id
from (values
  ('lower-pcs-flt-csat-upgrade', 'lower-pcs-flt'),
  ('lower-pcs-flt-csat-upgrade', 'lower-pcs-csat-tests')
) as v(combo, inc)
join packages c on c.slug = v.combo
join packages i on i.slug = v.inc
where not exists (
  select 1 from package_includes pi where pi.combo_package_id = c.id and pi.included_package_id = i.id
);

-- Check: one row, price 1048, returning_price 799, buyers_only true, includes = 2.
select p.slug, p.package_name, p.price, p.metadata ->> 'returning_price' as old_student_price,
       p.metadata ->> 'buyers_only' as buyers_only, p.metadata ->> 'listed' as listed,
       (select count(*) from package_includes pi where pi.combo_package_id = p.id) as includes
from packages p
where p.slug = 'lower-pcs-flt-csat-upgrade';
