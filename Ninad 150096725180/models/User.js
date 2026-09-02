const supabase = require('../config/db').default;

class User {
    static async findByEmail(email) {
        const { data, error } = await supabase.from(`users`).select(`*`).eq(`email`, email).single();
        if (error && error.code !== 'PGRST116') {
            throw new Error(error.message);
        }
        return data;
    }

    static async findById(id) {
        const { data, error } = await supabase.from(`users`).select(`id, username, email`).eq(`id`, id).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }

    static async create(user) {
        const { data, error } = await supabase.from(`users`).insert(user).select(`*`).single();
        if (error) {
            throw new Error(error.message);
        }
        return data;
    }
}

module.exports = User;
