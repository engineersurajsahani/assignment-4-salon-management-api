const supabase = require("../config/supabase");

const createUser = async (userData) => {
  const { error } = await supabase
    .from("users")
    .insert([userData]);

  return { error };
};

const findUserByEmail = async (email) => {
  return await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();
};

module.exports = {
  createUser,
  findUserByEmail
};