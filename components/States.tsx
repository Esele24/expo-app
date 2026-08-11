// import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

// import { Button } from '@/components/Button';
// import { colors, radius, space, type } from '@/theme';

// /**
//  * Loading, error and empty. Every screen that fetches anything needs all three,
//  * and the reason apps feel unfinished is that only the happy path got built.
//  */

// export function Loading({ label = 'Loading…' }: { label?: string }) {
//   return (
//     <View style={styles.center}>
//       <ActivityIndicator color={colors.accent} />
//       {label ? <Text style={styles.muted}>{label}</Text> : null}
//     </View>
//   );
// }

// export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
//   return (
//     <View style={styles.center}>
//       <View style={[styles.badge, { backgroundColor: colors.dangerSoft }]}>
//         <Text style={[styles.badgeMark, { color: colors.danger }]}>!</Text>
//       </View>
//       <Text style={styles.heading}>Something went wrong</Text>
//       {/* The real message, not a generic apology — it is the only clue you get
//           when this happens on someone else's phone. */}
//       <Text style={styles.muted}>{message}</Text>
//       {onRetry ? <Button label="Try again" onPress={onRetry} style={styles.action} /> : null}
//     </View>
//   );
// }

// export function EmptyState({ title, body }: { title: string; body: string }) {
//   return (
//     <View style={styles.center}>
//       <View style={[styles.badge, { backgroundColor: colors.accentSoft }]}>
//         <Text style={[styles.badgeMark, { color: colors.accent }]}>✓</Text>
//       </View>
//       <Text style={styles.heading}>{title}</Text>
//       <Text style={styles.muted}>{body}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   center: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: space.xl,
//     gap: space.sm,
//   },
//   badge: {
//     width: 52,
//     height: 52,
//     borderRadius: radius.pill,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: space.xs,
//   },
//   badgeMark: { fontSize: 24, fontWeight: '700' },
//   heading: { ...type.title, color: colors.ink, textAlign: 'center' },
//   muted: { ...type.body, color: colors.muted, textAlign: 'center' },
//   action: { marginTop: space.md },
// });
