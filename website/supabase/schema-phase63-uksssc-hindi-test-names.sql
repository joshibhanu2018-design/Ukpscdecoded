-- Phase 63 (14 Dec 2026): "UKSSSC Hindi Sectional N" -> "UKSSSC Hindi Test N" (Bhanu: call them Hindi tests).
-- Already run by Claude through the Supabase connector. Idempotent, no deletes.
update tests
set test_name = regexp_replace(test_name, '^UKSSSC Hindi Sectional ', 'UKSSSC Hindi Test '),
    updated_at = now()
where test_name like 'UKSSSC Hindi Sectional %';

select test_name from tests where test_name like 'UKSSSC Hindi %' order by test_name;
