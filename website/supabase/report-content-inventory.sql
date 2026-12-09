-- UKPSC Decoded: what is live on the website right now (READ ONLY).
-- Paste into Supabase -> SQL Editor -> Run. It only reads; it changes nothing.
-- Then click "Download CSV" (or copy the result) and send it in the chat.
-- It lists titles and counts only: no student data.

-- 1) Every lesson: does it have a video, English notes, Hindi notes?
select
  'LESSON' as kind,
  p.slug as course,
  l.sort_order,
  l.title,
  case when coalesce(l.youtube_id,'') <> '' or coalesce(l.bunny_video_id,'') <> '' then 'yes' else 'NO' end as video,
  case when l.pdf_en_path is not null then 'yes' else 'NO' end as notes_en,
  case when l.pdf_hi_path is not null then 'yes' else 'NO' end as notes_hi,
  case when l.source_lesson_id is not null then 'copy' else '' end as copy_of_crash_course,
  null::int as questions
from lessons l
join packages p on p.id = l.package_id
where l.is_active
union all
-- 2) Every test in every product: how many questions does it have?
select
  'TEST',
  p.slug,
  coalesce(pt.test_order, 0),
  t.test_name,
  null, null, null, null,
  coalesce(array_length(t.question_ids, 1), 0)
from package_tests pt
join packages p on p.id = pt.package_id
join tests t on t.id = pt.test_id
where p.is_active
order by 1, 2, 3, 4;
