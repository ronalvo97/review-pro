DROP POLICY IF EXISTS "Anyone can submit to waitlist" ON public.waitlist_submissions;

CREATE POLICY "Public can submit valid waitlist entries"
ON public.waitlist_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  email ~* '^[A-Za-z0-9._%%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'
  AND length(email) <= 254
  AND (name IS NULL OR length(name) <= 120)
  AND source IN ('landing', 'about', 'regulus', 'floating-cta')
);