const { createClient } = require('@supabase/supabase-js');

let supabase = null;
let supabaseAdmin = null;

/**
 * Lazily initialize the Supabase clients on first use.
 * This lets the server start even without credentials (for route testing).
 */
function getClients() {
  if (supabase) return { supabase, supabaseAdmin };

  const url = process.env.SUPABASE_URL;
  const anonKey = process.env.SUPABASE_ANON_KEY;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !anonKey) {
    throw new Error(
      'Supabase credentials missing. Set SUPABASE_URL and SUPABASE_ANON_KEY in your .env file.'
    );
  }

  supabase = createClient(url, anonKey);
  supabaseAdmin = serviceKey ? createClient(url, serviceKey) : supabase;

  return { supabase, supabaseAdmin };
}

// Proxy that lazily initializes on first property access
const supabaseProxy = new Proxy(
  {},
  {
    get(_target, prop) {
      const { supabase: client } = getClients();
      const value = client[prop];
      return typeof value === 'function' ? value.bind(client) : value;
    },
  }
);

const supabaseAdminProxy = new Proxy(
  {},
  {
    get(_target, prop) {
      const { supabaseAdmin: client } = getClients();
      const value = client[prop];
      return typeof value === 'function' ? value.bind(client) : value;
    },
  }
);

module.exports = { supabase: supabaseProxy, supabaseAdmin: supabaseAdminProxy };
