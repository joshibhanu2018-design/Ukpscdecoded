-- Phase 67 (18 Dec 2026): fill the 17 UKPSC theme-wise PYQ tests. Idempotent, no deletes, no question text.
--
-- Run AFTER the 9 "theme-questions" files (RO/ARO 2023 pre + mains, RO/ARO Accounts 2021 + 2024,
-- SEC RO 2024 pre + mains, AG Office 2021 + 2024, High Court ARO 2025) are in the questions table.
-- Each theme takes the questions of those papers with its subject(s), mixed in a fixed order
-- (md5 of the question id), split into equal parts. Fills only tests that still have no questions.
-- Time: 0.8 minute per question (UKPSC prelims pace), rounded up.

with slots(id, subjects, part, parts) as (values
  ('856e9bd2-d4c1-4806-9ef8-7c7e7791ebf8', array['Uttarakhand']::text[], 1, 3),
  ('ae0fbba1-9403-4908-a679-8cea6bf2e0f3', array['Uttarakhand']::text[], 2, 3),
  ('4c8ddc44-1d88-4e37-9f1a-56f8c96c2dc5', array['Uttarakhand']::text[], 3, 3),
  ('36d9936e-7d40-49e7-8a1e-56b1491c99c7', array['History']::text[], 1, 2),
  ('888e6f62-4c39-4eaa-8596-1a1978c2dcef', array['History']::text[], 2, 2),
  ('c59ae113-9279-42af-be0d-352b5c39a9e6', array['Polity']::text[], 1, 2),
  ('c933ebca-b35c-4b7c-aef8-6818157edb89', array['Polity']::text[], 2, 2),
  ('b5e5e0a9-5cdc-4376-88a5-4d4775353b28', array['Geography']::text[], 1, 2),
  ('0fa2cc75-973a-4900-a9e7-a9eb18dd4a7c', array['Geography']::text[], 2, 2),
  ('0c9e0eb5-2aa7-4a48-9f54-38b619017c2b', array['Science']::text[], 1, 2),
  ('51cfbf3f-417f-4ffc-8995-a2cbd57ae815', array['Science']::text[], 2, 2),
  ('5d1778cb-09f4-4bf1-9160-5a80678351d1', array['Computer']::text[], 1, 1),
  ('d336b76a-b935-4d10-9f40-6106877e8d91', array['Economy','Environment']::text[], 1, 1),
  ('e8c74f25-1fd8-4634-9efd-ee90e2775b10', array['Current Affairs']::text[], 1, 1),
  ('e6c7868a-7d90-4de0-a939-e926a2ea64b5', array['Reasoning','Maths']::text[], 1, 2),
  ('643845e9-0768-41a6-a7e1-deaef4ed4090', array['Reasoning','Maths']::text[], 2, 2),
  ('c912d540-fcc3-497e-a42d-2bc68d83dc93', array['General Hindi']::text[], 1, 1)
),
pool as (
  select q.id, q.question_id, q.subject
  from questions q
  where q.section_code = 'UKPSC-PYQ' and q.status = 'active'
    and split_part(q.question_id, '-', 3) in ('RAA24','SEC24P','SEC24M','AG24','HC25','RA23P','RA23M','RAA21','AG21')
),
picked as (
  select s.id as test_id, array_agg(r.qid order by r.rn) as ids
  from slots s
  join lateral (
    select p.id as qid, row_number() over (order by md5(p.question_id)) as rn, count(*) over () as cnt
    from pool p where p.subject = any(s.subjects)
  ) r on (r.rn - 1) * s.parts / r.cnt = s.part - 1
  group by s.id
)
update tests t set question_ids = pk.ids, total_questions = cardinality(pk.ids),
  duration_minutes = ceil(cardinality(pk.ids) * 0.8)
from picked pk
where t.id = pk.test_id::uuid and coalesce(cardinality(t.question_ids), 0) = 0;

-- Check: 17 theme tests and their sizes (about 1,543 questions in all).
select t.test_name, cardinality(t.question_ids) as questions, t.duration_minutes
from package_tests pt join tests t on t.id = pt.test_id join packages p on p.id = pt.package_id
where p.slug = 'pyq-test-series' and t.test_name like 'PYQ Theme:%'
order by pt.test_order;
