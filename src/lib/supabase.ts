import { createClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://jrhwjvaresmejwjfenup.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpyaHdqdmFyZXNtZWp3amZlbnVwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0MzM5OTksImV4cCI6MjA3MjAwOTk5OX0.JrpKORMPLMAVHBkhkUpBbmRq8DjseAPYyifKtqCOlFA';

export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);