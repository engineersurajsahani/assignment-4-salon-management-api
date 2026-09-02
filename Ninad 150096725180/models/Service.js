const supabase = require('../config/db').default;

class Service {
    static async findBySalonId(salonId) {
        const { data, error } = await supabase.from(`services`).select(`*`).eq(`salonId`, salonId);
        if (error) {
            throw new Error("something went wrong while fetching services");
        }
        return data;
    }

    static async findAvailable() {
        const { data, error } = await supabase.from(`services`).select(`*`).eq(`isAvailable`, true);
        if (error) {
            throw new Error("something went wrong while fetching available services");
        }
        return data;
    }

    static async findById(id) {
        const { data, error } = await supabase.from(`services`).select(`*`).eq(`id`, id).single();
        if (error) {
            throw new Error("something went wrong while fetching service by id");
        }
        return data;
    }

    static async create(service) {
        const { data, error } = await supabase.from(`services`).insert(service).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    static async findByIdAndUpdate(id, service) {
        const { data, error } = await supabase.from(`services`).update(service).eq(`id`, id).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    static async findByIdAndDelete(id) {
        const { data, error } = await supabase.from(`services`).delete().eq(`id`, id).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }
}

module.exports = Service;
