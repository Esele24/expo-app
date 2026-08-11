// import type { Enquiry } from '@/lib/types';

// /**
//  * Sample data for demo mode — used whenever .env has no Supabase credentials.
//  *
//  * Obviously fake, and exists so the app runs before a backend does. Timestamps
//  * are generated relative to "now" so the list never looks stale.
//  */

// const minutesAgo = (n: number) => new Date(Date.now() - n * 60 * 1000).toISOString();

// export const MOCK_ENQUIRIES: Enquiry[] = [
//   {
//     id: 'demo-1',
//     received_at: minutesAgo(12),
//     name: 'Ada Nwosu',
//     email: 'ada.nwosu@example.com',
//     phone: '+2348030000001',
//     message:
//       'Good afternoon. How much would it cost to cater for 100 guests at a wedding reception in GRA on the 5th of next month? Small chops and jollof, plus drinks if you handle that.',
//     source: 'website',
//     replied: false,
//     replied_at: null,
//   },
//   {
//     id: 'demo-2',
//     received_at: minutesAgo(95),
//     name: 'Tunde Bassey',
//     email: 'tbassey@example.com',
//     phone: '',
//     message: 'Do you deliver to Eleme? And what is the minimum order?',
//     source: 'website',
//     replied: false,
//     replied_at: null,
//   },
//   {
//     id: 'demo-3',
//     received_at: minutesAgo(60 * 26),
//     name: 'Chidinma Okafor',
//     email: 'chidinma.o@example.com',
//     phone: '+2347060000003',
//     message:
//       'Hi, I would like a quote for a birthday party, about 40 people, next Saturday. Is that too short notice?',
//     source: 'website',
//     replied: true,
//     replied_at: minutesAgo(60 * 25),
//   },
//   {
//     id: 'demo-4',
//     received_at: minutesAgo(60 * 74),
//     name: 'Emeka Duru',
//     email: 'emeka.duru@example.com',
//     phone: '+2348160000004',
//     message:
//       'Please send me your price list for corporate lunch packages. We are a team of 25 and would need this weekly.',
//     source: 'website',
//     replied: true,
//     replied_at: minutesAgo(60 * 70),
//   },
// ];
