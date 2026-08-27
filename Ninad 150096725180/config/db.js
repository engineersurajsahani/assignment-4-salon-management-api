const { createClient } = require("@supabase/supabase-js");

const supabaseUrl = `https://nghoqnbefsxqfvjdinex.supabase.co`;
const supabaseAnonKey = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5naG9xbmJlZnN4cWZ2amRpbmV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc0OTMzMzksImV4cCI6MjEwMzA2OTMzOX0.dOc6NjFj0Zeor2kIyItAN-ICew96e1GI3_E4ILkt12M`;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

if (supabase) {
    console.log("Supabase connected");
    console.log("-------------------------------------");
}

exports.default = supabase;
