const supabase = require('../config/supabase');

const getServicesBySalon = async (salonId) => {
    const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('salon_id', salonId);

    if (error) {
        throw error;
    }

    return data;
};

const createService = async (serviceData) => {
    const { data, error } = await supabase
        .from('services')
        .insert([serviceData])
        .select()
        .single();

    if (error) {
        throw error;
    }

    return data;
};

const getServiceById = async (id) => {
    const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('id', id)
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};

const updateService = async (id, serviceData) => {
    const { data, error } = await supabase
        .from('services')
        .update(serviceData)
        .eq('id', id)
        .select()
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};

const deleteService = async (id) => {
    const { data, error } = await supabase
        .from('services')
        .delete()
        .eq('id', id)
        .select()
        .maybeSingle();

    if (error) {
        throw error;
    }

    return data;
};

const getAvailableServices = async () => {
    const { data, error } = await supabase
        .from('services')
        .select('*')
        .eq('is_available', true);

    if (error) {
        throw error;
    }

    return data;
};

module.exports = {
    getServicesBySalon,
    createService,
    getServiceById,
    updateService,
    deleteService,
    getAvailableServices
};