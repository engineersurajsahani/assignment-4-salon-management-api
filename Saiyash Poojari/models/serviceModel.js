const supabase = require("../config/supabase");

const getServicesBySalon = async (salonId) => {
  return await supabase
    .from("services")
    .select("*")
    .eq("salonId", salonId);
};

const createService = async (serviceData) => {
  return await supabase
    .from("services")
    .insert([serviceData])
    .select()
    .single();
};

const updateService = async (id, serviceData) => {
  return await supabase
    .from("services")
    .update(serviceData)
    .eq("id", id)
    .select()
    .single();
};

const deleteService = async (id) => {
  return await supabase
    .from("services")
    .delete()
    .eq("id", id);
};

const getAvailableServices = async () => {
  return await supabase
    .from("services")
    .select("*")
    .eq("isAvailable", true);
};

module.exports = {
  getServicesBySalon,
  createService,
  updateService,
  deleteService,
  getAvailableServices
};