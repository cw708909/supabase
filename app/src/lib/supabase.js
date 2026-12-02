// The connection to our Supabase project.
//
// The URL and publishable key are public on purpose: they are in the web
// page, and the database's rules (row level security) are what keep each
// person's todos private. Never put a secret key in this file.
import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
)
