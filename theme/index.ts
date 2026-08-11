// import type { TextStyle, ViewStyle } from 'react-native';

// /**
//  * One source of truth for colour, spacing and type.
//  *
//  * Every screen imports from here rather than writing hex codes inline. That's
//  * what stops an app from drifting into six slightly different greys, and it
//  * means re-skinning this for a client is a single-file change.
//  */

// export const colors = {
//   // Warm off-white rather than pure #fff — easier on the eye over a long day,
//   // and it lets white cards actually read as raised surfaces.
//   bg: '#F7F7F5',
//   surface: '#FFFFFF',

//   ink: '#16181D',
//   inkSoft: '#4A4F58',
//   muted: '#8A9099',

//   border: '#E6E6E1',

//   // Deep teal is the "handled / all good" colour.
//   accent: '#0B6B5B',
//   accentSoft: '#E6F2EF',
//   accentInk: '#08483D',

//   // Amber is "needs you" — a new enquiry nobody has answered yet.
//   alert: '#B45309',
//   alertSoft: '#FDF3E3',
//   alertBorder: '#F0DCBB',

//   danger: '#B42318',
//   dangerSoft: '#FEECEA',
// } as const;

// // A 4pt scale. Sticking to these keys is what makes spacing look deliberate
// // instead of hand-tuned per screen.
// export const space = {
//   xs: 4,
//   sm: 8,
//   md: 12,
//   lg: 16,
//   xl: 24,
//   xxl: 32,
// } as const;

// export const radius = {
//   sm: 8,
//   md: 12,
//   lg: 16,
//   pill: 999,
// } as const;

// // Typed as TextStyle so `fontWeight: '700'` stays a literal and not `string`,
// // which is what makes spreading these into StyleSheet.create type-check.
// export const type = {
//   display: { fontSize: 30, fontWeight: '700', letterSpacing: -0.5 },
//   title: { fontSize: 20, fontWeight: '700', letterSpacing: -0.3 },
//   body: { fontSize: 16, fontWeight: '400' },
//   bodyStrong: { fontSize: 16, fontWeight: '600' },
//   small: { fontSize: 13, fontWeight: '400' },
//   // Uppercase micro-labels — used for section headers and stat captions.
//   label: { fontSize: 11, fontWeight: '700', letterSpacing: 0.8 },
// } satisfies Record<string, TextStyle>;

// export const shadow = {
//   card: {
//     shadowColor: '#000',
//     shadowOpacity: 0.05,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 2 },
//     elevation: 2,
//   },
// } satisfies Record<string, ViewStyle>;
