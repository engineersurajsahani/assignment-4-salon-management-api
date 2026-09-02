const supabase = require("../config/db");

async function getAllSalons() {
    const { data, error } = await supabase
        .from("salons")
        .select("*");

    if (error) {
        throw error;
    }

    return data;
}

async function getSalonById(id) {
    const { data, error } = await supabase
        .from("salons")
        .select("*")
        .eq("id", id)
        .single();

    if (error) {
        throw error;
    }

    return data;
}

async function createSalon(salon) {
    const { data, error } = await supabase
        .from("salons")
        .insert([salon])
        .select();

    if (error) {
        throw error;
    }

    return data;
}

async function updateSalon(id, salon) {
    const { data, error } = await supabase
        .from("salons")
        .update(salon)
        .eq("id", id)
        .select();

    if (error) {
        throw error;
    }

    return data;
}

async function deleteSalon(id) {
    const { data, error } = await supabase
        .from("salons")
        .delete()
        .eq("id", id)
        .select();

    if (error) {
        throw error;
    }

    return data;
}

module.exports = {
    getAllSalons,
    getSalonById,
    createSalon,
    updateSalon,
    deleteSalon
};