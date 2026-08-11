// /**
//  * The data layer. Every screen talks to these functions and to nothing else —
//  * no screen imports `supabase` directly.
//  *
//  * Why that matters: it is the seam that lets the whole app run on sample data
//  * before a backend exists, and it means swapping Supabase for something else
//  * later is a change to this one file rather than to every screen.
//  */

// import { isConfigured, requireSupabase } from '@/lib/supabase';
// import { MOCK_ENQUIRIES } from '@/lib/mockEnquiries';
// import type { Enquiry } from '@/lib/types';

// export const DEMO_MODE = !isConfigured;

// const COLUMNS = 'id, received_at, name, email, phone, message, source, replied, replied_at';

// // Demo mode keeps its edits in memory, so "mark handled" behaves like the real
// // thing for the length of a session and resets on reload.
// let demoRows: Enquiry[] = MOCK_ENQUIRIES.map((row) => ({ ...row }));

// const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// const byNewest = (a: Enquiry, b: Enquiry) =>
//   new Date(b.received_at).getTime() - new Date(a.received_at).getTime();

// /**
//  * Fetch every enquiry this user is allowed to see, newest first.
//  *
//  * There is no business_id filter here on purpose — Row Level Security does the
//  * filtering on the server. A client-side filter would be a suggestion; RLS is
//  * a rule, and it still holds if someone pulls the anon key out of the bundle.
//  */
// export async function listEnquiries(): Promise<Enquiry[]> {
//   if (DEMO_MODE) {
//     await sleep(600); // so loading states are visible while developing
//     return demoRows.slice().sort(byNewest);
//   }

//   const { data, error } = await requireSupabase()
//     .from('enquiries')
//     .select(COLUMNS)
//     .order('received_at', { ascending: false })
//     .limit(200);

//   if (error) throw new Error(error.message);
//   return (data ?? []) as Enquiry[];
// }

// /** One enquiry by id — the detail screen fetches its own row. */
// export async function getEnquiry(id: string): Promise<Enquiry | null> {
//   if (DEMO_MODE) {
//     await sleep(200);
//     return demoRows.find((row) => row.id === id) ?? null;
//   }

//   const { data, error } = await requireSupabase()
//     .from('enquiries')
//     .select(COLUMNS)
//     .eq('id', id)
//     // maybeSingle, not single: a missing row is a "not found" screen, not an
//     // error. `single()` throws when the result set is empty.
//     .maybeSingle();

//   if (error) throw new Error(error.message);
//   return (data as Enquiry | null) ?? null;
// }

// /**
//  * Flip the handled flag. Returns the updated row so the caller can trust the
//  * server's version rather than assuming its optimistic guess was right.
//  */
// export async function setReplied(id: string, replied: boolean): Promise<Enquiry> {
//   const replied_at = replied ? new Date().toISOString() : null;

//   if (DEMO_MODE) {
//     await sleep(300);
//     demoRows = demoRows.map((row) => (row.id === id ? { ...row, replied, replied_at } : row));
//     const updated = demoRows.find((row) => row.id === id);
//     if (!updated) throw new Error('That enquiry no longer exists.');
//     return updated;
//   }

//   const { data, error } = await requireSupabase()
//     .from('enquiries')
//     .update({ replied, replied_at })
//     .eq('id', id)
//     .select(COLUMNS)
//     .single();

//   if (error) throw new Error(error.message);
//   return data as Enquiry;
// }

// export type Summary = { unanswered: number; thisWeek: number; total: number };

// /** Counts for the header strip. Derived here so no screen recomputes them. */
// export function summarise(rows: Enquiry[]): Summary {
//   const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
//   return {
//     unanswered: rows.filter((row) => !row.replied).length,
//     thisWeek: rows.filter((row) => new Date(row.received_at).getTime() >= weekAgo).length,
//     total: rows.length,
//   };
// }
