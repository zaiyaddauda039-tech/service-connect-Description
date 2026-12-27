import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://vfxlhxniowinrtkgvbeg.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_epL07SliNwkJysjNy4wFlw_X0_FUrEm';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
