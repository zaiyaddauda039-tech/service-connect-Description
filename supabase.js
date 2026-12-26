
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'sb_publishable_epL07SliNwkJysjNy4wFlw_X0_FUrEm;

const SUPABASE_PUBLISHABLE_KEY = 'https://vfxlhxniowinrtkgvbeg.supabase.co';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
