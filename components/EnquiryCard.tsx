// import { Pressable, StyleSheet, Text, View } from 'react-native';

// import { colors, radius, shadow, space, type } from '@/theme';
// import { initials, relativeTime } from '@/lib/format';
// import type { Enquiry } from '@/lib/types';

// /**
//  * One row of the inbox.
//  *
//  * The design job here is the two-second glance: standing in a kitchen holding
//  * a phone, the owner needs to know *is this new* and *who is it from* before
//  * reading a single word of the message. So unanswered rows get an amber left
//  * edge and a tinted avatar; answered ones recede.
//  */
// export function EnquiryCard({ enquiry, onPress }: { enquiry: Enquiry; onPress: () => void }) {
//   const isNew = !enquiry.replied;

//   return (
//     <Pressable
//       onPress={onPress}
//       accessibilityRole="button"
//       accessibilityLabel={`Enquiry from ${enquiry.name}, ${isNew ? 'unanswered' : 'handled'}`}
//       style={({ pressed }) => [styles.card, isNew && styles.cardNew, pressed && styles.pressed]}
//     >
//       <View style={[styles.avatar, isNew ? styles.avatarNew : styles.avatarDone]}>
//         <Text style={[styles.avatarText, isNew ? styles.avatarTextNew : styles.avatarTextDone]}>
//           {initials(enquiry.name)}
//         </Text>
//       </View>

//       <View style={styles.body}>
//         <View style={styles.topRow}>
//           <Text style={styles.name} numberOfLines={1}>
//             {enquiry.name}
//           </Text>
//           <Text style={styles.time}>{relativeTime(enquiry.received_at)}</Text>
//         </View>

//         <Text style={styles.message} numberOfLines={2}>
//           {enquiry.message}
//         </Text>

//         {isNew ? (
//           <View style={styles.tag}>
//             <View style={styles.dot} />
//             <Text style={styles.tagText}>NEEDS A REPLY</Text>
//           </View>
//         ) : null}
//       </View>
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   card: {
//     flexDirection: 'row',
//     gap: space.md,
//     backgroundColor: colors.surface,
//     borderRadius: radius.lg,
//     padding: space.lg,
//     borderWidth: 1,
//     borderColor: colors.border,
//     ...shadow.card,
//   },
//   // A 3px amber edge does the same job as a bold unread row in an email client.
//   cardNew: {
//     borderLeftWidth: 3,
//     borderLeftColor: colors.alert,
//   },
//   pressed: { opacity: 0.7 },

//   avatar: {
//     width: 40,
//     height: 40,
//     borderRadius: radius.pill,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   avatarNew: { backgroundColor: colors.alertSoft },
//   avatarDone: { backgroundColor: colors.accentSoft },
//   avatarText: { fontSize: 14, fontWeight: '700' },
//   avatarTextNew: { color: colors.alert },
//   avatarTextDone: { color: colors.accent },

//   body: { flex: 1, gap: space.xs },
//   topRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
//   // flex: 1 on the name and not on the time is what makes a long name truncate
//   // instead of pushing the timestamp off the screen.
//   name: { ...type.bodyStrong, color: colors.ink, flex: 1 },
//   time: { ...type.small, color: colors.muted },
//   message: { ...type.small, color: colors.inkSoft, lineHeight: 19 },

//   tag: { flexDirection: 'row', alignItems: 'center', gap: space.xs, marginTop: space.xs },
//   dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: colors.alert },
//   tagText: { ...type.label, color: colors.alert },
// });
