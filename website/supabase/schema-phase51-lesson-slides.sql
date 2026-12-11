-- UKPSC Decoded — Phase 51: English/Hindi slides PDFs on lessons
-- Safe to run more than once. No DROP / DELETE / TRUNCATE.
--
-- slides_en_path / slides_hi_path: slides PDFs in the same private bucket as
-- the notes ("lesson-notes"). Crash-course slides are one bilingual file,
-- uploaded as the English slides. Students download a stamped copy, like notes.
--
-- Also fills in copies (lessons.source_lesson_id, e.g. the Lower PCS Crash
-- Course) that have no notes yet with the notes of the lesson they copy,
-- so buyers of either course see the same PDFs. A copy's own PDFs are kept.

alter table lessons add column if not exists slides_en_path text;
alter table lessons add column if not exists slides_hi_path text;

update lessons c
set pdf_en_path = s.pdf_en_path, updated_at = now()
from lessons s
where c.source_lesson_id = s.id and c.pdf_en_path is null and s.pdf_en_path is not null;

update lessons c
set pdf_hi_path = s.pdf_hi_path, updated_at = now()
from lessons s
where c.source_lesson_id = s.id and c.pdf_hi_path is null and s.pdf_hi_path is not null;

select 'lesson slides ready' as status;
