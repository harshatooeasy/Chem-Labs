CREATE TABLE public.experiments (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), owner_hash text NOT NULL, reactants text[] NOT NULL, reaction_id text, status text NOT NULL, created_at timestamptz NOT NULL DEFAULT now());
CREATE INDEX experiments_owner_created_idx ON public.experiments(owner_hash, created_at DESC, id);
GRANT ALL ON public.experiments TO service_role;
ALTER TABLE public.experiments ENABLE ROW LEVEL SECURITY;