-- UKPSC Decoded — Phase 56 (11 Dec 2026): TRI Add-on special classes 1-5.
-- Safe to re-run: UPDATE + INSERT ... WHERE NOT EXISTS only. No DROP / DELETE / TRUNCATE.
--
-- What it does (package tri-addon-videos, section "TRI topics"):
--   * The 4 "coming soon" placeholders from phase 47 get the final class titles
--     "TRI Class 1" .. "TRI Class 4" and a short description.
--   * Adds "TRI Class 5: Sports" (new special class; the old CA Sports copy stays as it is).
--   * Lessons stay without a video: students see "Notes ready · video coming soon" as soon
--     as the PDFs are uploaded (Admin → Lessons → Upload many PDFs at once, folder
--     tri-addon\rendered: tri-01 .. tri-05 match TRI Class 1 .. 5 by number).
--   * When a class video is recorded, paste its link with Edit on that lesson.

update lessons l set
  title = v.new_title,
  description = v.descr,
  updated_at = now()
from (values
  ('Urbanization I: Urban Growth, Census Trends, Smart Cities & Housing',
   'TRI Class 1: Urbanization I: Urban Growth, Census Towns & Urban Missions',
   'Census 2011 urban figures, statutory vs census towns, urban Uttarakhand, Smart Cities, AMRUT, PMAY-U, SBM, PM SVANidhi, UIDF, waste and plastic rules. Slides + notes in English and Hindi.'),
  ('Urbanization II: Urban Local Bodies (74th Amendment), Municipal Governance, Sanitation & Civic Amenities',
   'TRI Class 2: Urbanization II: Urban Local Bodies & the 74th Amendment',
   'History (Madras 1687, Mayo, Ripon), 74th Amendment article by article, 12th Schedule, 8 types of urban bodies, cantonment boards, Uttarakhand firsts. Slides + notes in English and Hindi.'),
  ('Indian Agriculture: Crops, Cropping Patterns, Irrigation, Soil Health, Green Revolution & Schemes',
   'TRI Class 3: Indian Agriculture: Seasons, Soils, Crops, Credit & Schemes',
   'Kharif-rabi-zaid, soil types, PM-KISAN, KCC, PMFBY, MSP, e-NAM, PMKSY, PM-KUSUM, organic farming and Uttarakhand agriculture. Slides + notes in English and Hindi.'),
  ('Statistics, Graphs & Diagrams: Bar, Pie, Line, Tables, Mean-Median-Mode',
   'TRI Class 4: Statistics, Graphs & Diagrams',
   'Pie charts (10 questions in TRI 2023), bar and line graphs, tables, percentage change, mean-median-mode with worked examples. Slides + notes in English and Hindi.')
) as v(old_title, new_title, descr)
where l.package_id = (select id from packages where slug = 'tri-addon-videos')
  and l.source_lesson_id is null
  and l.title in (v.old_title, v.new_title);

insert into lessons (package_id, title, description, youtube_id, bunny_video_id, pdf_en_path, pdf_hi_path,
                     sort_order, release_at, is_active, section, source_lesson_id, created_at, updated_at)
select p.id,
       'TRI Class 5: Sports: Teams, Trophies, Awards & Uttarakhand Sports',
       'Players per side, cups and trophies, sports terms, national awards, Paris 2024 and 2025 events, 38th National Games and Uttarakhand sports stars. Slides + notes in English and Hindi.',
       null, null, null, null,
       50, null, true, 'TRI topics', null, now(), now()
from packages p
where p.slug = 'tri-addon-videos'
  and not exists (
    select 1 from lessons x
    where x.package_id = p.id and x.title = 'TRI Class 5: Sports: Teams, Trophies, Awards & Uttarakhand Sports');

-- Check (read-only): the five TRI classes in order.
-- select l.sort_order, l.title, l.pdf_en_path is not null as notes_en, l.slides_en_path is not null as slides
-- from lessons l join packages p on p.id = l.package_id
-- where p.slug = 'tri-addon-videos' and l.section = 'TRI topics' order by l.sort_order;
