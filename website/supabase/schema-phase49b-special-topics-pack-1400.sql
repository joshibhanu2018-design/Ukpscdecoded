-- UKPSC Decoded — Phase 49b (5 Dec 2026): ONE Lower PCS add-on pack instead of two.
-- Safe to re-run: UPDATEs only. No DROP / DELETE / TRUNCATE. Run after phase 49.
--
-- Lower PCS Special Topics Pack (lower-pcs-topics-pack) = only what the Upper PCS course
-- doesn't have: 10 Lower PCS Full Length Tests + CSAT (14 classes + tests) + Current
-- Affairs 2026 videos + special classes (land revenue, computer, orientation).
--   Everyone: ₹1,400 (₹1,999 struck out) till 27 Dec.
--   Upper PCS Complete Prelims Pack / Premium / Mentorship owners: ₹999 (shown in My Courses).
-- The phase-48/49 combo "lower-pcs-tests-csat-upgrade" is no longer offered (its upgrade
-- price is removed; anyone who bought it keeps everything).

update packages set
  price = 1999, regular_price = 1999, founding_price = 1400,
  founding_ends_at = '2026-12-27 23:59:59+05:30',
  description = 'Only the Lower PCS / RO-ARO topics that a general GS course does not cover
10 Lower PCS Full Length Tests (100 GS + 50 Aptitude)
CSAT complete: 14 classes + CSAT tests (reasoning + arithmetic)
Current Affairs 2026 videos
Special classes: orientation, Uttarakhand land revenue, computer operation
₹999 if you already have the Upper PCS Complete Prelims Pack, Premium Test Series or Mentorship
Valid till 30 June 2027',
  highlights = '["10 Lower PCS Full Length Tests", "CSAT complete: 14 classes + CSAT tests", "Current Affairs 2026 videos", "Land revenue, computer & orientation classes", "₹999 for Upper PCS Complete / Premium students", "Valid till 30 June 2027"]'::jsonb,
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object(
    'card_tagline', '10 Full Length Tests + CSAT classes & tests + CA 2026 videos + land revenue & computer',
    'upgrade_from', jsonb_build_object('premium-test-series', 999, 'complete-prelims-pack', 999, 'prelims-mentorship', 999)),
  updated_at = now()
where slug = 'lower-pcs-topics-pack';

update packages set
  package_name = 'Lower PCS Tests + CSAT (Upper PCS students)',
  metadata = (coalesce(metadata, '{}'::jsonb) - 'upgrade_from') || jsonb_build_object('listed', false),
  updated_at = now()
where slug = 'lower-pcs-tests-csat-upgrade';

-- Check (2 rows): topics pack 1999 / 1400 with upgrade_from 999; old combo with no upgrade_from.
select slug, package_name, price, founding_price, metadata->'upgrade_from' upgrade_from, metadata->>'listed' listed
from packages where slug in ('lower-pcs-topics-pack', 'lower-pcs-tests-csat-upgrade');
