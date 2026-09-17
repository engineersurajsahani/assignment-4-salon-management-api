const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

// Read credentials from environment variables (never hardcode them)
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error(
    'Missing Supabase configuration. Please add SUPABASE_URL and SUPABASE_KEY to your .env file.'
  );
  process.exit(1);
}

// Create and export a single shared Supabase client for the whole app
const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: false,
  },
});

module.exports = supabase;
