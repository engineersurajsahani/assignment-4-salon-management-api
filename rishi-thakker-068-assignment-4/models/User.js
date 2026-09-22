const supabase = require('../config/db');

class User {

    static async findByEmail(email){
        const {data,error}= await supabase.from('users').select('*').eq('email',email).maybeSingle();
        if(error){
            throw new Error(error.message);
        }
        return data;
    }

    static async create(user){
        const {data,error}= await supabase.from('users').insert(user).select('id, username, email').single();

        if (error){
            throw new Error(error.message);
        }
        return data;
    }
}

module.exports = User;
