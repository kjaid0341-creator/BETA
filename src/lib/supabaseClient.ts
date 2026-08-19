import { createClient, SupabaseClient } from '@supabase/supabase-js';

// Get credentials from environment or runtime localStorage if saved
const getCredentials = () => {
  let url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  let anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (typeof window !== 'undefined') {
    const customUrl = localStorage.getItem('ember_supabase_url');
    const customKey = localStorage.getItem('ember_supabase_key');
    if (customUrl && customKey) {
      url = customUrl;
      anonKey = customKey;
    }
  }

  return { url, anonKey };
};

let cachedClient: SupabaseClient | null = null;
let lastUsedUrl = '';

export const getSupabase = (): SupabaseClient | null => {
  const { url, anonKey } = getCredentials();

  if (!url || !anonKey || url === 'your-supabase-url' || anonKey === 'your-anon-key') {
    return null;
  }

  if (cachedClient && lastUsedUrl === url) {
    return cachedClient;
  }

  try {
    cachedClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    });
    lastUsedUrl = url;
    return cachedClient;
  } catch (error) {
    console.warn('Failed to initialize Supabase client:', error);
    return null;
  }
};

export const isSupabaseConfigured = (): boolean => {
  return getSupabase() !== null;
};
