const supabase = require("../config/supabase");

const getAllSalons = async () => {
  return await supabase
    .from("salons")
    .select("*");
};

const getSalonById = async (id) => {
  return await supabase
    .from("salons")
    .select("*")
    .eq("id", id)
    .single();
};

const createSalon = async (salonData) => {
  return await supabase
    .from("salons")
    .insert([salonData])
    .select()
    .single();
};

const updateSalon = async (id, salonData) => {
  return await supabase
    .from("salons")
    .update(salonData)
    .eq("id", id)
    .select()
    .single();
};

const deleteSalon = async (id) => {
  return await supabase
    .from("salons")
    .delete()
    .eq("id", id)
    .select()
    .single();
};

const getTopSalons = async () => {
  return await supabase
    .from("salons")
    .select("*")
    .order("rating", { ascending: false })
    .limit(5);
};

const getSalonsByCity = async (city) => {
  return await supabase
    .from("salons")
    .select("*")
    .ilike("city", city);
};

module.exports = {
  getAllSalons,
  getSalonById,
  createSalon,
  updateSalon,
  deleteSalon,
  getTopSalons,
  getSalonsByCity
};