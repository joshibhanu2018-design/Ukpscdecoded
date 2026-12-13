-- Phase 60 (13 Dec 2026): Uttarakhand Special Classes + free UKSSSC videos. Idempotent, no deletes.
--
-- 1. uk-special-videos  "Uttarakhand Special Classes" (not sold on its own). Its lessons live in the
--    Lower PCS Crash Course, section "Uttarakhand Special Classes" (SECTION_SUBSETS in course-subsets.ts),
--    so one upload reaches: Lower PCS Crash Course and its bundles, and (metadata.included_with) the
--    Crash Course, Uttarakhand Crash Course, UK GK Pack, Complete Prelims Pack, UKSSSC Complete and
--    every bundle that holds one of them. First lesson: Kumaon ke British Commissioners (placeholder).
-- 2. Two free lessons in UKSSSC General Hindi Classes, section "Start here (free)": UKSSSC orientation
--    and the UKSSSC PYQ analysis video (placeholders; they show as Free Demo on the UKSSSC course page).
-- After running: Admin -> Lessons -> Edit each placeholder and paste the YouTube link.

-- 1a. The package
insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), 'Uttarakhand Special Classes', 299, 'video_course', true, 'uk-special-videos', now(), now()
where not exists (select 1 from packages p where p.slug = 'uk-special-videos');

update packages set
  package_name = 'Uttarakhand Special Classes',
  is_active = true,
  access_valid_till = '2027-06-30',
  description = 'Special classes on the most repeated Uttarakhand themes, for every course that has Uttarakhand.',
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'listed', false,
    'card_title', 'Uttarakhand Special Classes',
    'included_with', jsonb_build_array('crash-course', 'uttarakhand-crash-course', 'lower-pcs-crash-course',
                                       'uttarakhand-gk-pack', 'complete-prelims-pack', 'uksssc-complete')),
  updated_at = now()
where slug = 'uk-special-videos';

-- 1b. First special class (placeholder in the Lower PCS Crash Course)
insert into lessons (package_id, title, description, youtube_id, bunny_video_id, pdf_en_path, pdf_hi_path,
                     sort_order, release_at, is_active, section, source_lesson_id, created_at, updated_at)
select p.id, 'UK Special Class 1: Kumaon ke British Commissioners',
       'Every British Commissioner of Kumaon, their work and the questions asked on them.',
       null, null, null, null, 265, null, true, 'Uttarakhand Special Classes', null, now(), now()
from packages p
where p.slug = 'lower-pcs-crash-course'
  and not exists (select 1 from lessons x where x.package_id = p.id and x.title = 'UK Special Class 1: Kumaon ke British Commissioners');

-- 2. Free UKSSSC videos (placeholders)
insert into lessons (package_id, title, description, youtube_id, bunny_video_id, pdf_en_path, pdf_hi_path,
                     sort_order, release_at, is_active, section, source_lesson_id, is_free, created_at, updated_at)
select p.id, v.title, v.descr, null, null, null, null, v.ord, null, true, 'Start here (free)', null, true, now(), now()
from (values
  (1, 'UKSSSC Orientation: exam pattern, syllabus and how to prepare', 'The new UKSSSC Group C pattern, what is asked and a study plan. Free.'),
  (2, 'UKSSSC PYQ Analysis: what the past papers ask', 'Topic-wise analysis of recent UKSSSC papers and the most repeated themes. Free.')
) as v(ord, title, descr)
join packages p on p.slug = 'uksssc-hindi-classes'
where not exists (select 1 from lessons x where x.package_id = p.id and x.title = v.title);

-- Check: 1 package, 1 special lesson, 2 free UKSSSC lessons.
select (select count(*) from packages where slug = 'uk-special-videos') as package,
       (select count(*) from lessons where section = 'Uttarakhand Special Classes') as special_lessons,
       (select count(*) from lessons l join packages p on p.id = l.package_id
         where p.slug = 'uksssc-hindi-classes' and l.is_free) as free_uksssc_lessons;
