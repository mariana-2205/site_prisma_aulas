CREATE INDEX contact_submissions_email_lower_idx ON public.contact_submissions (lower(email), created_at DESC);
GRANT SELECT ON public.contact_submissions TO authenticated;
CREATE POLICY "Students read their own requests" ON public.contact_submissions
  FOR SELECT TO authenticated
  USING (lower(email) = lower((select auth.jwt() ->> 'email')));