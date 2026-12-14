-- Phase 62 (14 Dec 2026): who gets General Hindi, and a paid General Hindi Pack. Idempotent, no deletes.
--
-- Bhanu: Hindi should not be free with every course. It belongs in the complete packs, and in the Lower PCS
-- test series because RO/ARO asks Hindi; everyone else buys the new solo pack.
-- 1. general-hindi-classes (5 classes) now opens only for: Lower PCS + RO/ARO Complete, 3-Exam Complete.
-- 2. general-hindi-tests (6 sectionals) now opens only for: Lower PCS & RO/ARO Test Series,
--    Lower PCS + RO/ARO Complete, 3-Exam Complete.
--    (Upper PCS courses, Lower PCS Crash Course alone and the 10 FLT no longer get them.
--     UKSSSC Complete / Test Series keep their own copies through uksssc-hindi-classes / uksssc-tests.)
-- 3. New listed combo general-hindi-pack "General Hindi Pack", Rs 399 = both of the above, shown with CSAT
--    under individual courses.

update packages set
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'included_with', jsonb_build_array('lower-pcs-complete', 'three-exam-complete')),
  updated_at = now()
where slug = 'general-hindi-classes';

update packages set
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'included_with', jsonb_build_array('lower-pcs-test-series', 'lower-pcs-complete', 'three-exam-complete')),
  updated_at = now()
where slug = 'general-hindi-tests';

insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), 'General Hindi Pack', 399, 'combo_bundle', true, 'general-hindi-pack', now(), now()
where not exists (select 1 from packages p where p.slug = 'general-hindi-pack');

update packages set
  package_name = 'General Hindi Pack', package_type = 'combo_bundle', price = 399, is_active = true,
  validity_days = null, sort_order = 20,
  access_valid_till = '2027-06-30',
  description = 'General Hindi for RO/ARO, Lower PCS, UKSSSC and Upper PCS Mains
5 video classes with Hindi slides and notes: grammar, vocabulary, literature, Uttarakhand languages, muhavare-lokoktiyan
6 sectional tests of 25 questions each, built on past papers
Valid till 30 June 2027',
  highlights = '["5 General Hindi video classes", "Hindi slides + notes PDF for every class", "Garhwali-Kumaoni words and lokoktiyan", "6 sectional tests (150 questions) from past papers", "Valid till 30 June 2027"]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'listed', true, 'exam_tab', 'individual', 'separate_total', false,
    'card_title', 'General Hindi Pack',
    'card_tagline', '5 Hindi classes + notes + 6 sectional tests. For RO/ARO, Lower PCS, UKSSSC and Mains.'),
  updated_at = now()
where slug = 'general-hindi-pack';

insert into package_includes (combo_package_id, included_package_id)
select c.id, i.id
from packages c
join packages i on i.slug in ('general-hindi-classes', 'general-hindi-tests')
where c.slug = 'general-hindi-pack'
  and not exists (select 1 from package_includes pi where pi.combo_package_id = c.id and pi.included_package_id = i.id);

-- Check: pack price 399, 2 includes; classes open for 2 slugs, tests for 3.
select (select price from packages where slug = 'general-hindi-pack') as pack_price,
       (select count(*) from package_includes pi join packages p on p.id = pi.combo_package_id
         where p.slug = 'general-hindi-pack') as includes,
       (select jsonb_array_length(metadata->'included_with') from packages where slug = 'general-hindi-classes') as classes_for,
       (select jsonb_array_length(metadata->'included_with') from packages where slug = 'general-hindi-tests') as tests_for;
