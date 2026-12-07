-- Fixes Supabase Security Advisor "Security Definer View" (CRITICAL) on
-- public.annual_billing_signups (created in 056).
--
-- The view lists every organization's plan and billing status. By default a
-- view runs with its creator's permissions, which bypasses row-level
-- security, so it could expose all customers' billing info through the API.
--
-- 1. security_invoker makes the view obey the querying user's RLS.
-- 2. Revoking API roles' access means only the database owner (you, in the
--    Supabase SQL Editor) can read it. The app never queries this view.

ALTER VIEW public.annual_billing_signups SET (security_invoker = true);

REVOKE ALL ON public.annual_billing_signups FROM anon, authenticated;
