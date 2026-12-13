-- UKPSC Decoded — Phase 58 (13 Dec 2026): UKSSSC Group C tab and two courses
-- Safe to re-run: guarded INSERTs and UPDATEs only. No DROP / DELETE / TRUNCATE.
-- Run the whole file once in Supabase -> SQL Editor, BEFORE merging the pull request.
--
-- Prices set by the owner on 13 Dec 2026:
--   uksssc-test-series  ₹899   UKSSSC Test Series (listed on /uksssc)
--   uksssc-complete     ₹1,899 UKSSSC Complete Course (listed on /uksssc)
-- Parts (not listed, not sold alone):
--   uksssc-tests          28 new UKSSSC tests, 0 questions for now ("Soon"):
--                         10 PYQ papers, 6 Hindi sectionals, 2 computer tests, 10 full mocks
--   uksssc-hindi-classes  5 General Hindi classes, placeholders until the videos are uploaded
-- Existing products reused (buyers get them through package_includes):
--   Test Series: uttarakhand-intensive (20), lower-pcs-csat-tests (18), current-affairs-intensive (12)
--   Complete:    the Test Series + uttarakhand-crash-course + national-crash-course
--                + lower-pcs-csat-classes + ca-2026-videos + lower-pcs-special-videos (land revenue, computer)
-- Valid till 30 June 2027.

-- 1. Packages
insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), v.name, v.price, v.ptype, true, v.slug, now(), now()
from (values
  ('uksssc-complete',      'UKSSSC Group C Complete Course', 1899, 'combo_bundle'),
  ('uksssc-test-series',   'UKSSSC Group C Test Series',      899, 'combo_bundle'),
  ('uksssc-tests',         'UKSSSC Tests: PYQ, Hindi & Mocks', 899, 'test_series'),
  ('uksssc-hindi-classes', 'UKSSSC General Hindi Classes',     499, 'video_course')
) as v(slug, name, price, ptype)
where not exists (select 1 from packages p where p.slug = v.slug);

update packages set
  is_active = true,
  access_valid_till = '2027-06-30',
  validity_days = null, seats_total = null, discount_percentage = null, original_price = null,
  regular_price = null, founding_price = null, founding_ends_at = null,
  curriculum = '[]'::jsonb,
  updated_at = now()
where slug in ('uksssc-complete', 'uksssc-test-series', 'uksssc-tests', 'uksssc-hindi-classes');

update packages set
  package_name = 'UKSSSC Group C Complete Course', package_type = 'combo_bundle', price = 1899, sort_order = 30,
  description = 'For UKSSSC Graduate level, Inter level and uniformed posts
Uttarakhand + GS video lessons with Hindi and English notes, CSAT classes for reasoning, land revenue and computer classes
New General Hindi classes with Garhwali-Kumaoni, and the full UKSSSC Test Series
Valid till 30 June 2027',
  highlights = '["Uttarakhand + GS video lessons with notes", "12 CSAT classes for the 10 reasoning questions", "5 new General Hindi classes (incl. Garhwali-Kumaoni)", "Land revenue + computer classes", "Full UKSSSC Test Series: about 78 tests", "Valid till 30 June 2027"]'::jsonb,
  faq = '[{"question":"Which UKSSSC exams is this for?","answer":"Graduate level (Patwari, Lekhpal, VPDO, Supervisor), Inter level (Junior Assistant and more) and the written paper of uniformed posts. All have the same Uttarakhand, GS and Hindi base."},{"question":"Are all videos and tests ready?","answer":"The Uttarakhand, GS, CSAT, land revenue and computer videos and 50 tests open the day you buy. The Hindi classes, PYQ tests, Hindi sectionals and UKSSSC full mocks are added over the coming weeks and show Coming soon until then."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'exam_tab', 'uksssc', 'listed', true,
    'card_title', 'UKSSSC Complete Course',
    'card_tagline', 'Videos + notes + General Hindi + about 78 tests, built on the 2014-2025 UKSSSC papers')
where slug = 'uksssc-complete';

update packages set
  package_name = 'UKSSSC Group C Test Series', package_type = 'combo_bundle', price = 899, sort_order = 31, total_tests = 78,
  description = 'About 78 tests for UKSSSC Group C
10 UKSSSC PYQ papers with answers checked by us, 10 full mocks (40 Uttarakhand + 30 GS + 10 reasoning + 20 Hindi)
6 General Hindi sectionals (incl. Garhwali-Kumaoni), 2 computer tests
20 Uttarakhand tests, 18 CSAT tests, 12 current affairs tests
Valid till 30 June 2027',
  highlights = '["10 UKSSSC PYQ papers", "10 UKSSSC pattern full mocks", "6 General Hindi sectionals", "20 Uttarakhand + 18 CSAT + 12 CA tests", "Valid till 30 June 2027"]'::jsonb,
  faq = '[{"question":"Are all tests ready?","answer":"The 50 Uttarakhand, CSAT and current affairs tests open the day you buy. The PYQ papers, Hindi sectionals, computer tests and full mocks are added over the coming weeks and show Soon until then."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'exam_tab', 'uksssc', 'listed', true,
    'card_title', 'UKSSSC Test Series',
    'card_tagline', 'PYQ papers, full mocks, Hindi sectionals + 50 Uttarakhand, CSAT and CA tests')
where slug = 'uksssc-test-series';

update packages set package_name = 'UKSSSC Tests: PYQ, Hindi & Mocks', package_type = 'test_series', price = 899, sort_order = 97, total_tests = 28,
  description = 'UKSSSC PYQ papers, General Hindi sectionals, computer tests and full mocks',
  highlights = '[]'::jsonb, faq = '[]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('exam_tab', 'uksssc', 'listed', false, 'separate_total', false)
where slug = 'uksssc-tests';

update packages set package_name = 'UKSSSC General Hindi Classes', package_type = 'video_course', price = 499, sort_order = 98,
  description = 'General Hindi for UKSSSC: grammar, Garhwali-Kumaoni, literature and official writing',
  highlights = '[]'::jsonb, faq = '[]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('exam_tab', 'uksssc', 'listed', false, 'separate_total', false)
where slug = 'uksssc-hindi-classes';

-- 2. What each course includes
insert into package_includes (combo_package_id, included_package_id)
select c.id, i.id
from (values
  ('uksssc-test-series', 'uksssc-tests'),
  ('uksssc-test-series', 'uttarakhand-intensive'),
  ('uksssc-test-series', 'lower-pcs-csat-tests'),
  ('uksssc-test-series', 'current-affairs-intensive'),
  ('uksssc-complete',    'uksssc-test-series'),
  ('uksssc-complete',    'uksssc-tests'),
  ('uksssc-complete',    'uttarakhand-intensive'),
  ('uksssc-complete',    'lower-pcs-csat-tests'),
  ('uksssc-complete',    'current-affairs-intensive'),
  ('uksssc-complete',    'uksssc-hindi-classes'),
  ('uksssc-complete',    'uttarakhand-crash-course'),
  ('uksssc-complete',    'national-crash-course'),
  ('uksssc-complete',    'lower-pcs-csat-classes'),
  ('uksssc-complete',    'ca-2026-videos'),
  ('uksssc-complete',    'lower-pcs-special-videos')
) as v(combo, inc)
join packages c on c.slug = v.combo
join packages i on i.slug = v.inc
where not exists (
  select 1 from package_includes pi where pi.combo_package_id = c.id and pi.included_package_id = i.id
);

-- 3. Placeholder tests (0 questions -> students see "Soon"). Marking copied from Full Mock 1.
insert into tests (id, test_name, package_id, subject, total_questions, duration_minutes,
                   negative_marking_enabled, negative_marking_value, marks_per_question, question_ids, is_free_test)
select v.id::uuid, v.name, p.id, v.subject, v.q, v.mins,
       coalesce(fm.negative_marking_enabled, true), coalesce(fm.negative_marking_value, 0.25), coalesce(fm.marks_per_question, 1.0),
       '{}'::uuid[], false
from (values
  ('6b4b7879-6352-4149-99bb-41dfac6460ce', 'UKSSSC PYQ Paper 1', 'PYQ', 100, 120),
  ('eac345c7-83d5-4fe8-93ce-7a5c8728e9c5', 'UKSSSC PYQ Paper 2', 'PYQ', 100, 120),
  ('be02f6e4-5290-4a4f-887f-e5ac2fb565b6', 'UKSSSC PYQ Paper 3', 'PYQ', 100, 120),
  ('a5a63df4-8057-47a0-864d-b766b9cf40e6', 'UKSSSC PYQ Paper 4', 'PYQ', 100, 120),
  ('8218c63e-1cd8-427e-a998-7f4cbd6a28a4', 'UKSSSC PYQ Paper 5', 'PYQ', 100, 120),
  ('7bf5460f-84fd-49d4-9f53-d41c316dfe56', 'UKSSSC PYQ Paper 6', 'PYQ', 100, 120),
  ('de83996f-1414-4c4c-a007-2f99eadf633b', 'UKSSSC PYQ Paper 7', 'PYQ', 100, 120),
  ('093562dc-c00f-49b4-a881-55f0883f4671', 'UKSSSC PYQ Paper 8', 'PYQ', 100, 120),
  ('fa9ce67d-f5d4-480a-8aca-8e326ca13b46', 'UKSSSC PYQ Paper 9', 'PYQ', 100, 120),
  ('2f15a3a3-8390-4cac-95e5-93e85229e73b', 'UKSSSC PYQ Paper 10', 'PYQ', 100, 120),
  ('072fa0c9-b8b6-4f7a-bfd0-53e7c020fe78', 'UKSSSC Hindi Sectional 1: Grammar I: Sandhi, Samas, Upsarg, Pratyay', 'General Hindi', 25, 20),
  ('ae970c57-367d-4ad5-9a8f-f2de62c28ca3', 'UKSSSC Hindi Sectional 2: Grammar II: Tatsam-Tadbhav, Paryayvachi, Vilom', 'General Hindi', 25, 20),
  ('82751dad-1154-4664-93c0-cd6c300823be', 'UKSSSC Hindi Sectional 3: Grammar III: Vartani, Ling-Vachan, Viram Chinh', 'General Hindi', 25, 20),
  ('81bd960c-6049-4c33-adf1-41a6b5c9944e', 'UKSSSC Hindi Sectional 4: Garhwali-Kumaoni I: Words & Relations', 'General Hindi', 25, 20),
  ('de0f5fbe-3621-4288-8503-834ad96b1c05', 'UKSSSC Hindi Sectional 5: Garhwali-Kumaoni II: Proverbs & Folk Forms', 'General Hindi', 25, 20),
  ('ba4f2021-d7f1-44d0-b1e0-7373c26cadfc', 'UKSSSC Hindi Sectional 6: Literature & Official Writing', 'General Hindi', 25, 20),
  ('08afbe80-e929-4936-8882-f787e31855ef', 'UKSSSC Computer Test 1', 'Computer', 25, 20),
  ('896cd902-d8a0-4006-bca2-feddd6a511d7', 'UKSSSC Computer Test 2', 'Computer', 25, 20),
  ('ec2fcadc-92e0-4be9-bc7e-7872520b2f7d', 'UKSSSC Full Mock 1', 'Full Length', 100, 120),
  ('756d20ec-6f13-4b2e-ba23-acef8a6ec1a7', 'UKSSSC Full Mock 2', 'Full Length', 100, 120),
  ('9e3043e0-2d5d-47e6-82f9-473468946f51', 'UKSSSC Full Mock 3', 'Full Length', 100, 120),
  ('711e08d2-29af-4d57-920d-04d4df2854ca', 'UKSSSC Full Mock 4', 'Full Length', 100, 120),
  ('f0b6f877-4282-4613-8f23-016df1d33026', 'UKSSSC Full Mock 5', 'Full Length', 100, 120),
  ('d633528a-aa48-4b2e-bc3f-d7990c9d9346', 'UKSSSC Full Mock 6', 'Full Length', 100, 120),
  ('d5723fef-6532-4a91-8c0f-932fd5fc179a', 'UKSSSC Full Mock 7', 'Full Length', 100, 120),
  ('1df7de72-f63f-46ea-9bc0-d05d38c0323f', 'UKSSSC Full Mock 8', 'Full Length', 100, 120),
  ('4107d6ef-7ad5-4643-8c84-e47d8cb70110', 'UKSSSC Full Mock 9', 'Full Length', 100, 120),
  ('d40be3ae-83f0-4ad8-af55-0e36811ae3f7', 'UKSSSC Full Mock 10', 'Full Length', 100, 120)
) as v(id, name, subject, q, mins)
join packages p on p.slug = 'uksssc-tests'
left join lateral (select * from tests f where f.test_name = 'Full Mock 1' order by f.created_at limit 1) fm on true
where not exists (select 1 from tests t where t.id = v.id::uuid);

insert into package_tests (package_id, test_id, test_order)
select p.id, t.id,
       row_number() over (order by case t.subject when 'PYQ' then 1 when 'General Hindi' then 2 when 'Computer' then 3 else 4 end,
                                   length(t.test_name), t.test_name)
from packages p join tests t on t.package_id = p.id
where p.slug = 'uksssc-tests' and t.test_name like 'UKSSSC %'
  and not exists (select 1 from package_tests x where x.package_id = p.id and x.test_id = t.id);

-- 4. Hindi class placeholders (upload slides/notes/video later in Admin -> Lessons)
insert into lessons (package_id, title, description, youtube_id, bunny_video_id, pdf_en_path, pdf_hi_path,
                     sort_order, release_at, is_active, section, source_lesson_id, created_at, updated_at)
select p.id, v.title, v.descr, null, null, null, null, v.ord, null, true, 'General Hindi', null, now(), now()
from (values
  (10, 'UKSSSC Hindi Class 1: Grammar I: Varna, Sandhi, Samas, Upsarg, Pratyay', 'The grammar topics asked most in UKSSSC papers, with past questions. Slides + notes.'),
  (20, 'UKSSSC Hindi Class 2: Shabd Bhandar: Tatsam-Tadbhav, Paryayvachi, Vilom, Ek Shabd, Vartani', 'Word origins, synonyms, antonyms, one-word substitutes and correct spelling, with past questions. Slides + notes.'),
  (30, 'UKSSSC Hindi Class 3: Literature, Alankar, Punctuation and Official Writing', 'Poets and works, Uttarakhand writers, alankar, punctuation, sentence types, Rajbhasha and official letters. Slides + notes.'),
  (40, 'UKSSSC Hindi Class 4: Languages of Uttarakhand and Garhwali-Kumaoni Words', 'Official languages, dialects and sub-dialects, and the Garhwali and Kumaoni words asked in UKSSSC papers. Slides + notes.'),
  (50, 'UKSSSC Hindi Class 5: Muhavare-Lokoktiyan: Hindi, Garhwali and Kumaoni', 'Hindi idioms and proverbs asked again and again, and the Garhwali and Kumaoni sayings from UKSSSC papers. Slides + notes.')
) as v(ord, title, descr)
join packages p on p.slug = 'uksssc-hindi-classes'
where not exists (select 1 from lessons x where x.package_id = p.id and x.title = v.title);

-- Check: two listed courses (1899 and 899), includes 10 and 4, 28 tests, 5 Hindi lessons.
select p.slug, p.price, p.metadata ->> 'exam_tab' as tab, p.metadata ->> 'listed' as listed,
       (select count(*) from package_includes pi where pi.combo_package_id = p.id) as includes,
       (select count(*) from package_tests pt where pt.package_id = p.id) as tests,
       (select count(*) from lessons l where l.package_id = p.id) as lessons
from packages p
where p.slug like 'uksssc-%'
order by p.sort_order;
