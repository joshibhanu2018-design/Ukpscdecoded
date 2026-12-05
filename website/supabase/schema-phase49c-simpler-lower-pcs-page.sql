-- UKPSC Decoded — Phase 49c (5 Dec 2026): fewer Lower PCS products on the website.
-- Safe to re-run: UPDATEs only. Nothing is deleted; every buyer keeps access, and
-- hidden products can still be bought from their direct link.
--
-- Lower PCS page now shows only 3 products:
--   Lower PCS + RO/ARO Complete (main), Lower PCS & RO/ARO Test Series ₹1,299,
--   Lower PCS 10 Full Length Tests ₹549.
-- Hidden from the page:
--   Lower PCS Crash Course (videos alone sell poorly; Complete is the video product)
--   Lower PCS Special Topics Pack (now only the ₹999 upgrade for Upper PCS students,
--   offered in their My Courses and in the "Already bought an Upper PCS course?" box)

update packages set
  metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('listed', false),
  updated_at = now()
where slug in ('lower-pcs-crash-course', 'lower-pcs-topics-pack');

select slug, package_name, price, founding_price, metadata->>'listed' listed
from packages where metadata->>'exam_tab' = 'lower' order by sort_order;
