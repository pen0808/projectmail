import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

const isConfigured =
    supabaseUrl &&
    supabasePublishableKey &&
    supabaseUrl.startsWith('http');

if (!isConfigured) {
    console.error('Supabase not configured or invalid URL. App will work in limited mode.');
}

export const supabase = isConfigured
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null as any;
