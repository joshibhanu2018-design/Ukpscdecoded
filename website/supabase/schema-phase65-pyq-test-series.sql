-- Phase 65 (18 Dec 2026): UKPSC PYQ Test Series. Idempotent, no deletes.
--
-- Bhanu (18 Dec): every official UKPSC paper from 2024 onwards + Lower PCS 2021 is FREE as an online test;
-- the rest (older UKPSC papers + UKSSSC papers, theme-wise) is a paid series, Rs 599, valid 1 year, online only.
-- 1. Package pyq-test-series (test_series, Rs 599, validity_days 365, listed under Solo Packs).
-- 2. 32 placeholder tests (0 questions -> "Coming soon" until filled):
--    12 free full papers (is_free_test = true, "Free · Try now" on the course page),
--    6 older full papers, 14 theme-wise tests. Question SQL fills them later (only empty tests).
-- Marking: 1 mark, 0.25 negative (UKPSC prelims pattern).

insert into packages (id, package_name, price, package_type, is_active, slug, created_at, updated_at)
select gen_random_uuid(), 'UKPSC PYQ Test Series', 599, 'test_series', true, 'pyq-test-series', now(), now()
where not exists (select 1 from packages p where p.slug = 'pyq-test-series');

update packages set
  package_name = 'UKPSC PYQ Test Series', package_type = 'test_series', price = 599, is_active = true,
  validity_days = 365, access_valid_till = null, sort_order = 21, total_tests = 32,
  description = 'Every UKPSC past paper as an online test, with the official answer key
FREE: all official papers from 2024 onwards (Upper PCS GS + GAT, Lower PCS, RO/ARO Accounts, SEC RO, AG Office, High Court ARO) and Lower PCS 2021
PAID: older UKPSC papers (Upper PCS 2021, RO/ARO 2023, RO/ARO Accounts 2021, AG Office 2021) and UKSSSC papers, sorted theme-wise (Uttarakhand History, Geography, Polity, Culture, Economy, National GS, Hindi, Reasoning)
Online only, no PDF download. Valid 1 year from purchase',
  highlights = '["12 official papers free (2024 onwards + Lower PCS 2021)", "Older UKPSC papers as full timed tests", "UKPSC + UKSSSC questions theme-wise", "Official answer keys", "Valid 1 year, online only"]'::jsonb,
  faq = '[{"question":"Which papers are free?","answer":"Every official UKPSC paper from 2024 onwards and Lower PCS 2021. Log in and start them from this page."},{"question":"Can I download the papers?","answer":"No. The tests are online only. The official question papers can be downloaded from psc.uk.gov.in."},{"question":"How long is the access?","answer":"1 year from the day you buy."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'listed', true, 'exam_tab', 'individual', 'separate_total', false,
    'card_title', 'UKPSC PYQ Test Series',
    'card_tagline', '12 official papers free + older UKPSC and UKSSSC PYQs theme-wise. 1 year.'),
  updated_at = now()
where slug = 'pyq-test-series';

insert into tests (id, test_name, package_id, subject, total_questions, duration_minutes,
                   negative_marking_enabled, negative_marking_value, marks_per_question, question_ids, is_free_test)
select v.id::uuid, v.name, p.id, v.subject, v.q, v.mins, true, 0.25, 1.0, '{}'::uuid[], v.free
from (values
  ('3bfa962d-366b-4e67-9cc8-36f88d063a43', 'PYQ Free: Upper PCS 2025 GS Paper I', 'PYQ Free', 150, 120, true, 1),
  ('1024d886-19f4-40a7-ba98-6c23bf4bf6de', 'PYQ Free: Upper PCS 2025 GAT Paper II', 'PYQ Free', 100, 120, true, 2),
  ('e4fed583-f368-44d2-ac49-e2ce26f18fac', 'PYQ Free: Upper PCS 2025 GAT Paper II (re-exam 10 Sep 2025)', 'PYQ Free', 100, 120, true, 3),
  ('27759dde-a907-4f6f-b668-8713b1736fe2', 'PYQ Free: Upper PCS 2024 GS Paper I', 'PYQ Free', 150, 120, true, 4),
  ('da4794af-a0c6-4570-8c86-caa2b8e269d9', 'PYQ Free: Upper PCS 2024 GAT Paper II', 'PYQ Free', 100, 120, true, 5),
  ('e1975a5d-be30-4dce-94c7-c0f758c85ea3', 'PYQ Free: Lower PCS 2024', 'PYQ Free', 150, 120, true, 6),
  ('292b71f6-14f8-4189-98ab-8c2e13cd8db2', 'PYQ Free: Lower PCS 2021', 'PYQ Free', 150, 120, true, 7),
  ('0fa2cc75-973a-4900-a9e7-a9eb18dd4a7c', 'PYQ Free: RO/ARO (Accounts) 2024 Prelims', 'PYQ Free', 150, 120, true, 8),
  ('51cfbf3f-417f-4ffc-8995-a2cbd57ae815', 'PYQ Free: State Election Commission RO 2024 Prelims', 'PYQ Free', 150, 120, true, 9),
  ('5d1778cb-09f4-4bf1-9160-5a80678351d1', 'PYQ Free: State Election Commission RO 2024 Mains GS', 'PYQ Free', 200, 180, true, 10),
  ('643845e9-0768-41a6-a7e1-deaef4ed4090', 'PYQ Free: AG Office RO/ARO 2024 GK', 'PYQ Free', 200, 180, true, 11),
  ('9b227401-59b2-493a-bc0b-5338f305557a', 'PYQ Free: High Court ARO 2025 GK', 'PYQ Free', 200, 180, true, 12),
  ('c30b3e57-f2fe-4d40-b4c5-fd8b41e12a1f', 'PYQ Paper: Upper PCS 2021 GS Paper I', 'PYQ Papers', 150, 120, false, 13),
  ('05fd7949-275d-4f3d-b9a7-cc5a01c9ee60', 'PYQ Paper: Upper PCS 2021 GAT Paper II', 'PYQ Papers', 100, 120, false, 14),
  ('d912ff91-d264-4571-8dcd-77f9fcf1dbcb', 'PYQ Paper: RO/ARO 2023 Prelims', 'PYQ Papers', 150, 120, false, 15),
  ('34bc1113-0a82-447c-aed9-e8e85095fe82', 'PYQ Paper: RO/ARO 2023 Mains GS', 'PYQ Papers', 200, 180, false, 16),
  ('15de1601-9e6d-4757-b2ed-8ef1d0d0b921', 'PYQ Paper: RO/ARO (Accounts) 2021 Prelims', 'PYQ Papers', 150, 120, false, 17),
  ('ce0c66ce-d5e7-4c44-be7b-5adc3f9faef5', 'PYQ Paper: AG Office RO/ARO 2021 GK', 'PYQ Papers', 200, 180, false, 18),
  ('856e9bd2-d4c1-4806-9ef8-7c7e7791ebf8', 'PYQ Theme: Uttarakhand History', 'PYQ Theme-wise', 100, 120, false, 19),
  ('ae0fbba1-9403-4908-a679-8cea6bf2e0f3', 'PYQ Theme: Uttarakhand Geography', 'PYQ Theme-wise', 100, 120, false, 20),
  ('4c8ddc44-1d88-4e37-9f1a-56f8c96c2dc5', 'PYQ Theme: Uttarakhand Polity & Administration', 'PYQ Theme-wise', 100, 120, false, 21),
  ('888e6f62-4c39-4eaa-8596-1a1978c2dcef', 'PYQ Theme: Uttarakhand Art & Culture', 'PYQ Theme-wise', 100, 120, false, 22),
  ('c933ebca-b35c-4b7c-aef8-6818157edb89', 'PYQ Theme: Uttarakhand Economy & Schemes', 'PYQ Theme-wise', 100, 120, false, 23),
  ('36d9936e-7d40-49e7-8a1e-56b1491c99c7', 'PYQ Theme: Indian History', 'PYQ Theme-wise', 100, 120, false, 24),
  ('c59ae113-9279-42af-be0d-352b5c39a9e6', 'PYQ Theme: Indian Polity', 'PYQ Theme-wise', 100, 120, false, 25),
  ('b5e5e0a9-5cdc-4376-88a5-4d4775353b28', 'PYQ Theme: Geography', 'PYQ Theme-wise', 100, 120, false, 26),
  ('d336b76a-b935-4d10-9f40-6106877e8d91', 'PYQ Theme: Indian Economy', 'PYQ Theme-wise', 100, 120, false, 27),
  ('0c9e0eb5-2aa7-4a48-9f54-38b619017c2b', 'PYQ Theme: General Science & Computer', 'PYQ Theme-wise', 100, 120, false, 28),
  ('6f0c6769-84b7-4620-9ad1-59fee1640e4b', 'PYQ Theme: Environment & Ecology', 'PYQ Theme-wise', 100, 120, false, 29),
  ('e8c74f25-1fd8-4634-9efd-ee90e2775b10', 'PYQ Theme: Current Affairs', 'PYQ Theme-wise', 100, 120, false, 30),
  ('c912d540-fcc3-497e-a42d-2bc68d83dc93', 'PYQ Theme: General Hindi', 'PYQ Theme-wise', 100, 120, false, 31),
  ('e6c7868a-7d90-4de0-a939-e926a2ea64b5', 'PYQ Theme: Reasoning & Maths', 'PYQ Theme-wise', 100, 120, false, 32)
) as v(id, name, subject, q, mins, free, ord)
join packages p on p.slug = 'pyq-test-series'
where not exists (select 1 from tests t where t.id = v.id::uuid);

insert into package_tests (package_id, test_id, test_order)
select p.id, t.id, v.ord
from (values
  ('3bfa962d-366b-4e67-9cc8-36f88d063a43', 1),
  ('1024d886-19f4-40a7-ba98-6c23bf4bf6de', 2),
  ('e4fed583-f368-44d2-ac49-e2ce26f18fac', 3),
  ('27759dde-a907-4f6f-b668-8713b1736fe2', 4),
  ('da4794af-a0c6-4570-8c86-caa2b8e269d9', 5),
  ('e1975a5d-be30-4dce-94c7-c0f758c85ea3', 6),
  ('292b71f6-14f8-4189-98ab-8c2e13cd8db2', 7),
  ('0fa2cc75-973a-4900-a9e7-a9eb18dd4a7c', 8),
  ('51cfbf3f-417f-4ffc-8995-a2cbd57ae815', 9),
  ('5d1778cb-09f4-4bf1-9160-5a80678351d1', 10),
  ('643845e9-0768-41a6-a7e1-deaef4ed4090', 11),
  ('9b227401-59b2-493a-bc0b-5338f305557a', 12),
  ('c30b3e57-f2fe-4d40-b4c5-fd8b41e12a1f', 13),
  ('05fd7949-275d-4f3d-b9a7-cc5a01c9ee60', 14),
  ('d912ff91-d264-4571-8dcd-77f9fcf1dbcb', 15),
  ('34bc1113-0a82-447c-aed9-e8e85095fe82', 16),
  ('15de1601-9e6d-4757-b2ed-8ef1d0d0b921', 17),
  ('ce0c66ce-d5e7-4c44-be7b-5adc3f9faef5', 18),
  ('856e9bd2-d4c1-4806-9ef8-7c7e7791ebf8', 19),
  ('ae0fbba1-9403-4908-a679-8cea6bf2e0f3', 20),
  ('4c8ddc44-1d88-4e37-9f1a-56f8c96c2dc5', 21),
  ('888e6f62-4c39-4eaa-8596-1a1978c2dcef', 22),
  ('c933ebca-b35c-4b7c-aef8-6818157edb89', 23),
  ('36d9936e-7d40-49e7-8a1e-56b1491c99c7', 24),
  ('c59ae113-9279-42af-be0d-352b5c39a9e6', 25),
  ('b5e5e0a9-5cdc-4376-88a5-4d4775353b28', 26),
  ('d336b76a-b935-4d10-9f40-6106877e8d91', 27),
  ('0c9e0eb5-2aa7-4a48-9f54-38b619017c2b', 28),
  ('6f0c6769-84b7-4620-9ad1-59fee1640e4b', 29),
  ('e8c74f25-1fd8-4634-9efd-ee90e2775b10', 30),
  ('c912d540-fcc3-497e-a42d-2bc68d83dc93', 31),
  ('e6c7868a-7d90-4de0-a939-e926a2ea64b5', 32)
) as v(id, ord)
join packages p on p.slug = 'pyq-test-series'
join tests t on t.id = v.id::uuid
where not exists (select 1 from package_tests pt where pt.package_id = p.id and pt.test_id = t.id);

-- Check: price 599, validity 365, 32 tests, 12 free.
select p.price, p.validity_days,
       (select count(*) from package_tests pt where pt.package_id = p.id) as tests,
       (select count(*) from package_tests pt join tests t on t.id = pt.test_id where pt.package_id = p.id and t.is_free_test) as free_tests
from packages p where p.slug = 'pyq-test-series';
