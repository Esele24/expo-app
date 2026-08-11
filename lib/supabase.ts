// import 'react-native-url-polyfill/auto';

// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { createClient, type SupabaseClient } from '@supabase/supabase-js';

// // Expo only inlines variables that start with EXPO_PUBLIC_, and only when they
// // are read with literal dot notation — process.env[name] returns undefined in a
// // built app. See https://docs.expo.dev/guides/environment-variables/
// const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
// const anonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// /**
//  * True once .env is filled in. Until then the app runs on sample data so it
//  * still starts, still looks like the real thing, and can be shown to someone
//  * before a backend exists.
//  */
// export const isConfigured = Boolean(url && anonKey);

// /**
//  * The anon key is safe to ship — it is designed to be public, and Row Level
//  * Security in schema.sql is what actually stops one client reading another's
//  * enquiries. The *service role* key must never appear in this app; it lives
//  * only in the Flask server's .env.
//  */
// export const supabase: SupabaseClient | null = isConfigured
//   ? createClient(url as string, anonKey as string, {
//       auth: {
//         // Without a storage adapter the session is lost on every app restart,
//         // because React Native has no localStorage.
//         storage: AsyncStorage,
//         autoRefreshToken: true,
//         persistSession: true,
//         // Only relevant on the web, where Supabase parses the URL fragment
//         // after an OAuth redirect. On a phone there is no URL to parse.
//         detectSessionInUrl: false,
//       },
//     })
//   : null;

// /**
//  * Narrowing helper. Every call site has already checked `isConfigured`, but
//  * TypeScript cannot see that across module boundaries — this turns the check
//  * into one honest throw instead of a `!` on every line.
//  */
// export function requireSupabase(): SupabaseClient {
//   if (!supabase) throw new Error('Supabase is not configured — see .env.example');
//   return supabase;
// }
