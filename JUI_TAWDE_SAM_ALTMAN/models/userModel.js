const supabase = require("../config/supabase");

const findUserByEmail = async (email) => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
};

const findUserById = async (id) => {
  const { data, error } = await supabase
    .from("users")
    .select("id, username, email")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data;
};

const createUser = async (userData) => {
  const { data, error } = await supabase
    .from("users")
    .insert([userData])
    .select("id, username, email")
    .single();

  if (error) {
    throw error;
  }

  return data;
};

module.exports = {
  findUserByEmail,
  findUserById,
  createUser
};