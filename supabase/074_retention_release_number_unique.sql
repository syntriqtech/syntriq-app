-- Run this in the Supabase Dashboard SQL Editor (dev/staging first).
-- Guarantees each retention release number (the "n" in 7148-RET-n) is unique
-- per job, including cancelled releases, so a number can never be reused.
--
-- If this errors with "could not create unique index", a job already has two
-- releases with the same number. Find them with:
--   select job_id, release_number, count(*) from retention_releases
--   group by 1,2 having count(*) > 1;
-- then renumber one of each pair and run this again.

create unique index if not exists retention_releases_job_number_uniq
  on retention_releases (job_id, release_number);
