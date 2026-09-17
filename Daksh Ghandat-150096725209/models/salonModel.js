const supabase = require('../config/supabase');

// Get every salon
async function getAllSalons() {
  const { data, error } = await supabase.from('salons').select('*');
  return { data, error };
}

// Get a single salon by UUID. Returns data: null when not found.
async function getSalonById(id) {
  const { data, error } = await supabase
    .from('salons')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  return { data, error };
}

// Create a new salon (id is generated automatically by PostgreSQL)
async function createSalon(salonData) {
  const { data, error } = await supabase
    .from('salons')
    .insert([salonData])
    .select('*')
    .single();

  return { data, error };
}

// Update a salon with the given fields
async function updateSalon(id, updates) {
  const { data, error } = await supabase
    .from('salons')
    .update(updates)
    .eq('id', id)
    .select('*')
    .single();

  return { data, error };
}

// Delete a salon by id
async function deleteSalon(id) {
  const { data, error } = await supabase
    .from('salons')
    .delete()
    .eq('id', id)
    .select('id')
    .single();

  return { data, error };
}

// Top 5 salons ordered by rating (highest first)
async function getTopSalons() {
  const { data, error } = await supabase
    .from('salons')
    .select('*')
    .order('rating', { ascending: false })
    .limit(5);

  return { data, error };
}

// All salons in a given city (case-insensitive match)
async function getSalonsByCity(city) {
  const { data, error } = await supabase
    .from('salons')
    .select('*')
    .ilike('city', city);

  return { data, error };
}

module.exports = {
  getAllSalons,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon,
  getTopSalons,
  getSalonsByCity,
};
