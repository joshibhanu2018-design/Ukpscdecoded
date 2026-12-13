-- =====================================================================
-- Phase 59 (Dec 2026 security audit): lock three database views that
-- anyone on the internet could read with the site's public (anon) key.
--
--   active_enrollments        -> every buyer's name, email, payment id
--   telegram_unused_questions -> question bank WITH correct answers
--   test_performance_summary  -> test score statistics
--
-- They were created as "security definer" views, so they ignored Row
-- Level Security, and the anon/authenticated roles had full rights on
-- them. The website only reads them through the server (service role),
-- which keeps working after this file.
--
-- Safe to run more than once. No DROP / DELETE / TRUNCATE.
-- Run in Supabase -> SQL Editor -> New query -> paste -> Run.
-- =====================================================================

-- 1. Views now obey the permissions of whoever queries them.
alter view if exists public.active_enrollments set (security_invoker = true);
alter view if exists public.telegram_unused_questions set (security_invoker = true);
alter view if exists public.test_performance_summary set (security_invoker = true);

-- 2. The public browser roles get no access to them at all.
revoke all on public.active_enrollments from anon, authenticated;
revoke all on public.telegram_unused_questions from anon, authenticated;
revoke all on public.test_performance_summary from anon, authenticated;

-- 3. The server role keeps reading them (it already can; this just makes it explicit).
grant select on public.active_enrollments to service_role;
grant select on public.telegram_unused_questions to service_role;
grant select on public.test_performance_summary to service_role;

-- 4. Supabase linter warning: fix the function's search path.
alter function public.award_test_xp set search_path = public;

-- Check (should return 0 rows):
-- select table_name, grantee from information_schema.role_table_grants
--  where table_schema = 'public' and grantee in ('anon','authenticated')
--    and table_name in ('active_enrollments','telegram_unused_questions','test_performance_summary');
