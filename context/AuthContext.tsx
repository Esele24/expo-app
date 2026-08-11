// import type { Session } from '@supabase/supabase-js';
// import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

// import { isConfigured, requireSupabase } from '@/lib/supabase';

// type AuthValue = {
//   session: Session | null;
//   loading: boolean;
//   isAuthed: boolean;
//   email: string | null;
//   signIn: (email: string, password: string) => Promise<void>;
//   signOut: () => Promise<void>;
// };

// const AuthContext = createContext<AuthValue | null>(null);

// /**
//  * Holds the signed-in session and exposes sign in / sign out.
//  *
//  * The important detail is `loading`. On a cold start Supabase has to read the
//  * saved session out of AsyncStorage, which is async — so for a moment we know
//  * neither that the user is signed in nor that they aren't. Rendering the login
//  * screen during that gap is the classic bug: the app flashes "sign in" at
//  * someone who is already signed in. `loading` is what prevents that.
//  */
// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [session, setSession] = useState<Session | null>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Demo mode has no auth at all — go straight to the inbox.
//     if (!isConfigured) {
//       setLoading(false);
//       return;
//     }

//     const supabase = requireSupabase();
//     let active = true;

//     supabase.auth.getSession().then(({ data }) => {
//       if (!active) return;
//       setSession(data.session);
//       setLoading(false);
//     });

//     // Fires on sign in, sign out and silent token refresh, so the UI never
//     // drifts out of step with the real auth state.
//     const { data: listener } = supabase.auth.onAuthStateChange((_event, next) => {
//       setSession(next);
//     });

//     return () => {
//       active = false;
//       listener.subscription.unsubscribe();
//     };
//   }, []);

//   const value = useMemo<AuthValue>(
//     () => ({
//       session,
//       loading,
//       // Signed in, or running without a backend at all.
//       isAuthed: !isConfigured || Boolean(session),
//       email: session?.user?.email ?? null,

//       async signIn(emailAddress: string, password: string) {
//         const { error } = await requireSupabase().auth.signInWithPassword({
//           email: emailAddress.trim(),
//           password,
//         });
//         if (error) throw new Error(error.message);
//       },

//       async signOut() {
//         if (!isConfigured) return;
//         await requireSupabase().auth.signOut();
//         setSession(null);
//       },
//     }),
//     [session, loading],
//   );

//   return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
// }

// export function useAuth(): AuthValue {
//   const context = useContext(AuthContext);
//   if (!context) throw new Error('useAuth must be used inside <AuthProvider>');
//   return context;
// }
