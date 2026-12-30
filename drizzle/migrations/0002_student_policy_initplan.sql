DROP POLICY "Students read their own requests" ON public.contact_submissions;
CREATE POLICY "Students read their own requests" ON public.contact_submissions
  FOR SELECT TO authenticated
  USING (lower(email) = lower(((select auth.jwt()) ->> 'email')));