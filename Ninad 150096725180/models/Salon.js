const supabase = require('../config/db').default;

class Salon {
    static async findAll() {
        const { data, error } = await supabase.from(`salons`).select(`*`);
        if (error) {
            throw new Error("something went wrong while fetching salons");
        }
        return data;
    }

    static async findTop(limit = 5) {
        const { data, error } = await supabase.from(`salons`).select(`*`).order(`rating`, { ascending: false }).limit(limit);
        if (error) {
            throw new Error("something went wrong while fetching top salons");
        }
        return data;
    }

    static async findByCity(city) {
        const { data, error } = await supabase.from(`salons`).select(`*`).ilike(`city`, city);
        if (error) {
            throw new Error("something went wrong while fetching salons by city");
        }
        return data;
    }

    static async findById(id) {
        const { data, error } = await supabase.from(`salons`).select(`*`).eq(`id`, id).single();
        if (error) {
            throw new Error("something went wrong while fetching salon by id");
        }
        return data;
    }

    static async create(salon) {
        const { data, error } = await supabase.from(`salons`).insert(salon).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    static async findByIdAndUpdate(id, salon) {
        const { data, error } = await supabase.from(`salons`).update(salon).eq(`id`, id).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    static async findByIdAndDelete(id) {
        const { data, error } = await supabase.from(`salons`).delete().eq(`id`, id).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }
}

module.exports = Salon;
