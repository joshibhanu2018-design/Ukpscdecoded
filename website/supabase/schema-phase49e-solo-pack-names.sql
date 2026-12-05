-- UKPSC Decoded — Phase 49e (5 Dec 2026): Solo Pack names (owner's wording).
-- Safe to re-run: UPDATEs only. Only names change; slugs, prices, links and access stay.
--   uttarakhand-gk-pack       Uttarakhand GK Pack            -> Uttarakhand Complete Package
--   uttarakhand-intensive     Uttarakhand Intensive          -> Uttarakhand Test Series
--   current-affairs-intensive Current Affairs Intensive      -> Current Affairs Test Series
--   current-affairs-2026      Current Affairs 2026           -> Current Affairs 26-27 Complete
--   ca-2026-videos            Current Affairs 2026: Videos   -> Current Affairs 26-27: Videos (shown in My Courses)

update packages p set
  package_name = v.name,
  metadata = coalesce(p.metadata, '{}'::jsonb) || jsonb_build_object('card_title', v.name),
  updated_at = now()
from (values
  ('uttarakhand-gk-pack',       'Uttarakhand Complete Package'),
  ('uttarakhand-intensive',     'Uttarakhand Test Series'),
  ('current-affairs-intensive', 'Current Affairs Test Series'),
  ('current-affairs-2026',      'Current Affairs 26-27 Complete'),
  ('ca-2026-videos',            'Current Affairs 26-27: Videos')
) as v(slug, name)
where p.slug = v.slug;

select slug, package_name, metadata->>'card_title' card_title, price
from packages
where slug in ('uttarakhand-gk-pack','uttarakhand-intensive','current-affairs-intensive','current-affairs-2026','ca-2026-videos');
