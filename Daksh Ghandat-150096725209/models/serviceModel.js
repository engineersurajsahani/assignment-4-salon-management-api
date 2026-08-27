const supabase = require('../config/supabase');

// Get all services of one salon
async function getServicesBySalonId(salonId) {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('salonId', salonId);

  return { data, error };
}

// Get a single service by UUID. Returns data: null when not found.
async function getServiceById(id) {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('id', id)
    .maybeSingle();

  return { data, error };
}

// Create a new service for a salon (id is generated automatically by PostgreSQL)
async function createService(serviceData) {
  const { data, error } = await supabase
    .from('services')
    .insert([serviceData])
    .select('*')
    .single();

  return { data, error };
}

// Update a service with the given fields
async function updateService(id, updates) {
  const { data, error } = await supabase
    .from('services')
    .update(updates)
    .eq('id', id)
    .select('*')
    .single();

  return { data, error };
}

// Delete a service by id
async function deleteService(id) {
  const { data, error } = await supabase
    .from('services')
    .delete()
    .eq('id', id)
    .select('id')
    .single();

  return { data, error };
}

// Only services where isAvailable is true
async function getAvailableServices() {
  const { data, error } = await supabase
    .from('services')
    .select('*')
    .eq('isAvailable', true);

  return { data, error };
}

module.exports = {
  getServicesBySalonId,
  getServiceById,
  createService,
  updateService,
  deleteService,
  getAvailableServices,
};
