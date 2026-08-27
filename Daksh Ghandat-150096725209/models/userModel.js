const supabase = require('../config/supabase');

// Find a user by email. Returns data: null when no user exists.
async function findUserByEmail(email) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('email', email)
    .maybeSingle();

  return { data, error };
}

// Create a new user. The password must already be hashed before calling this.
// Only id, username and email are returned so the hash never leaves the model.
async function createUser({ username, email, hashedPassword }) {
  const { data, error } = await supabase
    .from('users')
    .insert([{ username, email, password: hashedPassword }])
    .select('id, username, email')
    .single();

  return { data, error };
}

module.exports = { findUserByEmail, createUser };
