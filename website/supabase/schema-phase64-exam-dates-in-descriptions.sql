-- Phase 64 (18 Dec 2026): course descriptions follow the revised UKPSC calendar
-- the owner gave on 10 Dec 2026 (src/lib/examInfo.ts): TRI 25 Apr 2027 and
-- RO/ARO prelims 30 May 2027, both tentative. AI assistants and Google read
-- these descriptions, so the old dates ("TRI 15 Jan 2027", "RO/ARO April 2027")
-- must go. Idempotent: replace() does nothing once the old text is gone.

update packages
set description = replace(description, 'TRI 15 Jan 2027 · RO/ARO Prelims April 2027', 'TRI 25 Apr 2027 · RO/ARO Prelims 30 May 2027 (tentative)')
where slug = 'three-exam-complete' and description like '%TRI 15 Jan 2027%';

update packages
set description = replace(description, 'RO/ARO Prelims (April 2027, same syllabus)', 'RO/ARO Prelims (30 May 2027 tentative, same syllabus)')
where slug = 'lower-pcs-complete' and description like '%April 2027, same syllabus%';

update packages
set description = replace(description, 'Tax & Revenue Inspector exam (15 Jan 2027)', 'Tax & Revenue Inspector exam (25 Apr 2027, tentative)')
where slug = 'tri-addon' and description like '%(15 Jan 2027)%';

-- Check: should return no rows.
select slug from packages where description ~ '(15 Jan 2027|April 2027)';
