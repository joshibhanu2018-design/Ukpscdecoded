-- Phase 61 (13 Dec 2026): General Hindi classes + Hindi sectional tests for every course. Idempotent, no deletes.
--
-- Hindi is in the Lower PCS / RO-ARO prelims and in the Upper PCS mains, so the 5 UKSSSC Hindi classes and the
-- 6 Hindi sectional tests now also open for those courses. Nothing is copied: both new packages point at the
-- same lessons and tests, so one upload reaches everyone.
-- 1. general-hindi-classes "General Hindi Classes" (not sold on its own): shows the "General Hindi" section of
--    UKSSSC General Hindi Classes (SECTION_SUBSETS in course-subsets.ts).
-- 2. general-hindi-tests "General Hindi Sectional Tests" (not sold on its own): the 6 UKSSSC Hindi Sectionals.
-- Both open (metadata.included_with) for: Crash Course, Complete Prelims Pack, Premium / Basic Test Series,
-- Prelims Mentorship, Lower PCS Crash Course, Lower PCS Test Series, Lower PCS 10 FLT, Lower PCS Complete,
-- Three-Exam Complete, and every bundle that holds one of them.

-- 1. Classes
insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), 'General Hindi Classes', 299, 'video_course', true, 'general-hindi-classes', now(), now()
where not exists (select 1 from packages p where p.slug = 'general-hindi-classes');

-- 2. Tests
insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), 'General Hindi Sectional Tests', 199, 'test_series', true, 'general-hindi-tests', now(), now()
where not exists (select 1 from packages p where p.slug = 'general-hindi-tests');

update packages set
  is_active = true,
  access_valid_till = '2027-06-30',
  description = case slug
    when 'general-hindi-classes' then '5 General Hindi classes: grammar, vocabulary, literature, Uttarakhand languages, muhavare-lokoktiyan.'
    else '6 General Hindi sectional tests of 25 questions, built from past papers.' end,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'listed', false,
    'card_title', package_name,
    'included_with', jsonb_build_array('crash-course', 'complete-prelims-pack', 'premium-test-series',
                                       'basic-test-series', 'prelims-mentorship', 'lower-pcs-crash-course',
                                       'lower-pcs-test-series', 'lower-pcs-flt', 'lower-pcs-complete',
                                       'three-exam-complete')),
  updated_at = now()
where slug in ('general-hindi-classes', 'general-hindi-tests');

insert into package_tests (package_id, test_id, test_order)
select p.id, t.id, v.ord
from (values
  ('072fa0c9-b8b6-4f7a-bfd0-53e7c020fe78', 1), ('ae970c57-367d-4ad5-9a8f-f2de62c28ca3', 2),
  ('82751dad-1154-4664-93c0-cd6c300823be', 3), ('81bd960c-6049-4c33-adf1-41a6b5c9944e', 4),
  ('de0f5fbe-3621-4288-8503-834ad96b1c05', 5), ('ba4f2021-d7f1-44d0-b1e0-7373c26cadfc', 6)
) as v(tid, ord)
join tests t on t.id = v.tid::uuid
join packages p on p.slug = 'general-hindi-tests'
where not exists (select 1 from package_tests x where x.package_id = p.id and x.test_id = t.id);

-- Check: 2 packages, 6 tests linked, 5 Hindi classes in the source section.
select (select count(*) from packages where slug in ('general-hindi-classes', 'general-hindi-tests')) as packages,
       (select count(*) from package_tests pt join packages p on p.id = pt.package_id
         where p.slug = 'general-hindi-tests') as hindi_tests,
       (select count(*) from lessons l join packages p on p.id = l.package_id
         where p.slug = 'uksssc-hindi-classes' and l.section = 'General Hindi') as hindi_classes;
