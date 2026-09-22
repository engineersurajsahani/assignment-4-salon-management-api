const {createClient}= require('@supabase/supabase-js');;

const supabaseURL='https://okwqafxsiwvclwmfmngq.supabase.co';
const supabaseAnonKey='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9rd3FhZnhzaXd2Y2x3bWZtbmdxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODcyODQ1NDcsImV4cCI6MjEwMjg2MDU0N30.SonnzVfxiVWQTSp5lKzP7InaxjQ6jtuHdM6iOhatSWo';

const supabase = createClient(supabaseURL, supabaseAnonKey);

module.exports = supabase;