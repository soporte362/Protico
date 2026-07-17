import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

async function run() {
  if (!supabaseUrl) return;
  const supabase = createClient(supabaseUrl, supabaseAnonKey!);
  
  const { data: cats, error: catsError } = await supabase.from('service_categories').select('*');
  console.log('Categories:', cats);
  if (catsError) console.error('Cats error:', catsError);

  const { data: rules, error: rulesError } = await supabase.from('financial_rules').select('*');
  if (rulesError) console.error('Rules error:', rulesError);
  else {
    console.log('Financial Rules in database:', rules);
  }
}

run();
