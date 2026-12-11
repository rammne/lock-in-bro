import { createClient } from '@supabase/supabase-js'

// Browser uses the publishable key only for Auth (D-009). All data goes through Express.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
