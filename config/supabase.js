const { createClient } = require('@supabase/supabase-js');

const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !key) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY must be set');
}

const supabase = createClient(url, key, {
  auth: {
    persistSession: false,
    autoRefreshToken: false
  }
});

const checkConnection = async () => {
  const { error } = await supabase
    .from('salons')
    .select('id', { head: true, count: 'exact' });

  if (error) {
    throw new Error(`Supabase check failed: ${error.message}`);
  }
};

module.exports = { supabase, checkConnection };