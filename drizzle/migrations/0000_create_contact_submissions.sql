CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  kind text NOT NULL DEFAULT 'contato',
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  message text,
  details text
);
CREATE INDEX contact_submissions_created_at_idx ON public.contact_submissions (created_at DESC);
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;