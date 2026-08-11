// /**
//  * Display helpers. Kept out of the components so they can be reasoned about
//  * (and later tested) without rendering anything.
//  */

// /** "12m ago", "3h ago", "Yesterday", "12 Aug" — the phrasing an inbox uses. */
// export function relativeTime(iso: string): string {
//   const then = new Date(iso);
//   if (Number.isNaN(then.getTime())) return '';

//   const minutes = Math.floor((Date.now() - then.getTime()) / 60000);

//   if (minutes < 1) return 'Just now';
//   if (minutes < 60) return `${minutes}m ago`;

//   const hours = Math.floor(minutes / 60);
//   if (hours < 24) return `${hours}h ago`;
//   if (hours < 48) return 'Yesterday';

//   return then.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
// }

// /** The long form, for the detail screen where precision beats brevity. */
// export function fullTimestamp(iso: string): string {
//   const then = new Date(iso);
//   if (Number.isNaN(then.getTime())) return '';
//   return then.toLocaleString(undefined, {
//     weekday: 'short',
//     day: 'numeric',
//     month: 'short',
//     hour: '2-digit',
//     minute: '2-digit',
//   });
// }

// /** First letter of each of the first two words — the avatar fallback. */
// export function initials(name = ''): string {
//   return name
//     .trim()
//     .split(/\s+/)
//     .slice(0, 2)
//     .map((word) => word[0] ?? '')
//     .join('')
//     .toUpperCase();
// }

// /**
//  * Nigerian numbers get typed as 0803..., 234803..., +234 803... — normalise to
//  * the digits-only international form wa.me expects.
//  */
// export function whatsappNumber(phone = ''): string {
//   const digits = phone.replace(/\D/g, '');
//   if (!digits) return '';
//   if (digits.startsWith('234')) return digits;
//   if (digits.startsWith('0')) return `234${digits.slice(1)}`;
//   return digits;
// }
