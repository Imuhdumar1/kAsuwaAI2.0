import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase: SupabaseClient | null = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export async function upsertRecord(table: string, payload: Record<string, unknown>) {
  if (!supabase) return null;

  const { data, error } = await supabase.from(table).upsert(payload).select().single();
  if (error) throw error;
  return data;
}

export async function fetchRecords(table: string) {
  if (!supabase) return [];

  const { data, error } = await supabase.from(table).select('*');
  if (error) throw error;
  return data ?? [];
}
