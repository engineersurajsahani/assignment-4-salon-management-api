const supabase = require("../config/db");

const TABLE = "salons";

async function listSalons(req, res) {
  const { data, error } = await supabase.from(TABLE).select("*");

  if (error) {
    return res.status(500).json({ message: "Could not fetch salons", error: error.message });
  }

  return res.status(200).json(data);
}

async function getSalon(req, res) {
  const { id } = req.params;

  const { data, error } = await supabase.from(TABLE).select("*").eq("id", id).single();

  if (error || !data) {
    return res.status(404).json({ message: `No salon found with id ${id}` });
  }

  return res.status(200).json(data);
}

async function createSalon(req, res) {
  const { name, city, address, rating } = req.body;

  if (!name || !city || !address || rating === undefined) {
    return res
      .status(400)
      .json({ message: "name, city, address and rating are all required" });
  }

  const { data, error } = await supabase
    .from(TABLE)
    .insert([{ name, city, address, rating }])
    .select();

  if (error) {
    return res.status(500).json({ message: "Could not create salon", error: error.message });
  }

  return res.status(201).json({ message: "Salon created", salon: data[0] });
}

async function updateSalon(req, res) {
  const { id } = req.params;
  const { name, city, address, rating } = req.body;

  const { data, error } = await supabase
    .from(TABLE)
    .update({ name, city, address, rating })
    .eq("id", id)
    .select();

  if (error) {
    return res.status(500).json({ message: "Could not update salon", error: error.message });
  }

  if (!data || data.length === 0) {
    return res.status(404).json({ message: `No salon found with id ${id}` });
  }

  return res.status(200).json({ message: "Salon updated", salon: data[0] });
}

async function deleteSalon(req, res) {
  const { id } = req.params;

  const { data, error } = await supabase.from(TABLE).delete().eq("id", id).select();

  if (error) {
    return res.status(500).json({ message: "Could not delete salon", error: error.message });
  }

  if (!data || data.length === 0) {
    return res.status(404).json({ message: `No salon found with id ${id}` });
  }

  return res.status(200).json({ message: "Salon deleted" });
}

module.exports = { listSalons, getSalon, createSalon, updateSalon, deleteSalon };
