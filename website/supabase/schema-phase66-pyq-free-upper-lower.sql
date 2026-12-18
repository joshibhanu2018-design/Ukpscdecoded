-- Phase 66 (18 Dec 2026): PYQ Test Series, Bhanu's revised split. Idempotent, no deletes.
--
-- Bhanu: all Upper PCS and Lower PCS papers FREE; every other paper (RO/ARO, RO/ARO Accounts, SEC RO,
-- AG Office, High Court ARO) goes into the paid series THEME-WISE, so the paid series has more questions.
-- 1. Upper PCS 2021 GS + GAT become free (9 free papers in all).
-- 2. The 9 other paper slots of phase 65 are renamed into theme tests (no test is deleted):
--    17 UKPSC theme tests (filled by schema-phase67 after the question files run) + 6 UKSSSC theme slots.
-- 3. New order: free papers first, then UKPSC themes, then UKSSSC themes. Product text updated.
-- Only touches tests that still have no questions.

update tests t set
  test_name = coalesce(v.name, t.test_name), subject = v.subject, is_free_test = v.free
from (values
  ('3bfa962d-366b-4e67-9cc8-36f88d063a43', null, 'PYQ Free', true, 1),
  ('1024d886-19f4-40a7-ba98-6c23bf4bf6de', null, 'PYQ Free', true, 2),
  ('e4fed583-f368-44d2-ac49-e2ce26f18fac', null, 'PYQ Free', true, 3),
  ('27759dde-a907-4f6f-b668-8713b1736fe2', null, 'PYQ Free', true, 4),
  ('da4794af-a0c6-4570-8c86-caa2b8e269d9', null, 'PYQ Free', true, 5),
  ('c30b3e57-f2fe-4d40-b4c5-fd8b41e12a1f', $n$PYQ Free: Upper PCS 2021 GS Paper I$n$, 'PYQ Free', true, 6),
  ('05fd7949-275d-4f3d-b9a7-cc5a01c9ee60', $n$PYQ Free: Upper PCS 2021 GAT Paper II$n$, 'PYQ Free', true, 7),
  ('e1975a5d-be30-4dce-94c7-c0f758c85ea3', null, 'PYQ Free', true, 8),
  ('292b71f6-14f8-4189-98ab-8c2e13cd8db2', null, 'PYQ Free', true, 9),
  ('856e9bd2-d4c1-4806-9ef8-7c7e7791ebf8', $n$PYQ Theme: Uttarakhand GK 1$n$, 'PYQ Theme-wise', false, 10),
  ('ae0fbba1-9403-4908-a679-8cea6bf2e0f3', $n$PYQ Theme: Uttarakhand GK 2$n$, 'PYQ Theme-wise', false, 11),
  ('4c8ddc44-1d88-4e37-9f1a-56f8c96c2dc5', $n$PYQ Theme: Uttarakhand GK 3$n$, 'PYQ Theme-wise', false, 12),
  ('36d9936e-7d40-49e7-8a1e-56b1491c99c7', $n$PYQ Theme: Indian History 1$n$, 'PYQ Theme-wise', false, 13),
  ('888e6f62-4c39-4eaa-8596-1a1978c2dcef', $n$PYQ Theme: Indian History 2$n$, 'PYQ Theme-wise', false, 14),
  ('c59ae113-9279-42af-be0d-352b5c39a9e6', $n$PYQ Theme: Indian Polity 1$n$, 'PYQ Theme-wise', false, 15),
  ('c933ebca-b35c-4b7c-aef8-6818157edb89', $n$PYQ Theme: Indian Polity 2$n$, 'PYQ Theme-wise', false, 16),
  ('b5e5e0a9-5cdc-4376-88a5-4d4775353b28', $n$PYQ Theme: Geography 1$n$, 'PYQ Theme-wise', false, 17),
  ('0fa2cc75-973a-4900-a9e7-a9eb18dd4a7c', $n$PYQ Theme: Geography 2$n$, 'PYQ Theme-wise', false, 18),
  ('0c9e0eb5-2aa7-4a48-9f54-38b619017c2b', $n$PYQ Theme: General Science 1$n$, 'PYQ Theme-wise', false, 19),
  ('51cfbf3f-417f-4ffc-8995-a2cbd57ae815', $n$PYQ Theme: General Science 2$n$, 'PYQ Theme-wise', false, 20),
  ('5d1778cb-09f4-4bf1-9160-5a80678351d1', $n$PYQ Theme: Computer$n$, 'PYQ Theme-wise', false, 21),
  ('d336b76a-b935-4d10-9f40-6106877e8d91', $n$PYQ Theme: Economy & Environment$n$, 'PYQ Theme-wise', false, 22),
  ('e8c74f25-1fd8-4634-9efd-ee90e2775b10', $n$PYQ Theme: Current Affairs$n$, 'PYQ Theme-wise', false, 23),
  ('e6c7868a-7d90-4de0-a939-e926a2ea64b5', $n$PYQ Theme: Reasoning & Maths 1$n$, 'PYQ Theme-wise', false, 24),
  ('643845e9-0768-41a6-a7e1-deaef4ed4090', $n$PYQ Theme: Reasoning & Maths 2$n$, 'PYQ Theme-wise', false, 25),
  ('c912d540-fcc3-497e-a42d-2bc68d83dc93', $n$PYQ Theme: General Hindi$n$, 'PYQ Theme-wise', false, 26),
  ('6f0c6769-84b7-4620-9ad1-59fee1640e4b', $n$UKSSSC PYQ Theme: Uttarakhand GK 1$n$, 'UKSSSC PYQ Theme-wise', false, 27),
  ('9b227401-59b2-493a-bc0b-5338f305557a', $n$UKSSSC PYQ Theme: Uttarakhand GK 2$n$, 'UKSSSC PYQ Theme-wise', false, 28),
  ('d912ff91-d264-4571-8dcd-77f9fcf1dbcb', $n$UKSSSC PYQ Theme: General Studies 1$n$, 'UKSSSC PYQ Theme-wise', false, 29),
  ('34bc1113-0a82-447c-aed9-e8e85095fe82', $n$UKSSSC PYQ Theme: General Studies 2$n$, 'UKSSSC PYQ Theme-wise', false, 30),
  ('15de1601-9e6d-4757-b2ed-8ef1d0d0b921', $n$UKSSSC PYQ Theme: General Hindi$n$, 'UKSSSC PYQ Theme-wise', false, 31),
  ('ce0c66ce-d5e7-4c44-be7b-5adc3f9faef5', $n$UKSSSC PYQ Theme: Reasoning & Maths$n$, 'UKSSSC PYQ Theme-wise', false, 32)
) as v(id, name, subject, free, ord)
where t.id = v.id::uuid and coalesce(cardinality(t.question_ids), 0) = 0;

update package_tests pt set test_order = v.ord
from (values
  ('3bfa962d-366b-4e67-9cc8-36f88d063a43', 1),
  ('1024d886-19f4-40a7-ba98-6c23bf4bf6de', 2),
  ('e4fed583-f368-44d2-ac49-e2ce26f18fac', 3),
  ('27759dde-a907-4f6f-b668-8713b1736fe2', 4),
  ('da4794af-a0c6-4570-8c86-caa2b8e269d9', 5),
  ('c30b3e57-f2fe-4d40-b4c5-fd8b41e12a1f', 6),
  ('05fd7949-275d-4f3d-b9a7-cc5a01c9ee60', 7),
  ('e1975a5d-be30-4dce-94c7-c0f758c85ea3', 8),
  ('292b71f6-14f8-4189-98ab-8c2e13cd8db2', 9),
  ('856e9bd2-d4c1-4806-9ef8-7c7e7791ebf8', 10),
  ('ae0fbba1-9403-4908-a679-8cea6bf2e0f3', 11),
  ('4c8ddc44-1d88-4e37-9f1a-56f8c96c2dc5', 12),
  ('36d9936e-7d40-49e7-8a1e-56b1491c99c7', 13),
  ('888e6f62-4c39-4eaa-8596-1a1978c2dcef', 14),
  ('c59ae113-9279-42af-be0d-352b5c39a9e6', 15),
  ('c933ebca-b35c-4b7c-aef8-6818157edb89', 16),
  ('b5e5e0a9-5cdc-4376-88a5-4d4775353b28', 17),
  ('0fa2cc75-973a-4900-a9e7-a9eb18dd4a7c', 18),
  ('0c9e0eb5-2aa7-4a48-9f54-38b619017c2b', 19),
  ('51cfbf3f-417f-4ffc-8995-a2cbd57ae815', 20),
  ('5d1778cb-09f4-4bf1-9160-5a80678351d1', 21),
  ('d336b76a-b935-4d10-9f40-6106877e8d91', 22),
  ('e8c74f25-1fd8-4634-9efd-ee90e2775b10', 23),
  ('e6c7868a-7d90-4de0-a939-e926a2ea64b5', 24),
  ('643845e9-0768-41a6-a7e1-deaef4ed4090', 25),
  ('c912d540-fcc3-497e-a42d-2bc68d83dc93', 26),
  ('6f0c6769-84b7-4620-9ad1-59fee1640e4b', 27),
  ('9b227401-59b2-493a-bc0b-5338f305557a', 28),
  ('d912ff91-d264-4571-8dcd-77f9fcf1dbcb', 29),
  ('34bc1113-0a82-447c-aed9-e8e85095fe82', 30),
  ('15de1601-9e6d-4757-b2ed-8ef1d0d0b921', 31),
  ('ce0c66ce-d5e7-4c44-be7b-5adc3f9faef5', 32)
) as v(id, ord), packages p
where p.slug = 'pyq-test-series' and pt.package_id = p.id and pt.test_id = v.id::uuid;

update packages set
  description = 'Every UKPSC past paper online, with the official answer key
FREE: all Upper PCS (2021, 2024, 2025: GS + GAT) and Lower PCS (2021, 2024) papers as full timed tests
PAID: about 1,500 more official UKPSC questions from RO/ARO, RO/ARO Accounts, State Election Commission RO, AG Office and High Court ARO papers, sorted into 17 theme-wise tests (Uttarakhand GK, History, Polity, Geography, Science, Computer, Economy, Current Affairs, Reasoning, Hindi), plus UKSSSC theme tests
Online only, no PDF download. Valid 1 year from purchase',
  highlights = '["9 Upper + Lower PCS papers free", "1,500+ more UKPSC PYQs in 17 theme-wise tests", "UKSSSC PYQ theme tests", "Official answer keys, Hindi + English", "Valid 1 year, online only"]'::jsonb,
  faq = '[{"question":"Which papers are free?","answer":"All Upper PCS (2021, 2024, 2025) and Lower PCS (2021, 2024) papers. Log in and start them from this page."},{"question":"What do I get for Rs 599?","answer":"Theme-wise tests built from every other official UKPSC paper (RO/ARO, RO/ARO Accounts, SEC RO, AG Office, High Court ARO) and UKSSSC papers, with the official answers."},{"question":"Can I download the papers?","answer":"No. The tests are online only. The official question papers can be downloaded from psc.uk.gov.in."},{"question":"How long is the access?","answer":"1 year from the day you buy."}]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'card_tagline', 'Upper + Lower PCS papers free. 1,500+ more UKPSC PYQs theme-wise + UKSSSC. 1 year.'),
  updated_at = now()
where slug = 'pyq-test-series';

-- Check: 9 free tests, 32 tests in all.
select count(*) filter (where t.is_free_test) as free_tests, count(*) as tests
from package_tests pt join tests t on t.id = pt.test_id join packages p on p.id = pt.package_id
where p.slug = 'pyq-test-series';
