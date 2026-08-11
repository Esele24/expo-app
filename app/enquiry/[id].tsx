// import { useCallback, useState } from 'react';
// import { useFocusEffect, useLocalSearchParams } from 'expo-router';
// import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

// import { Button } from '@/components/Button';
// import { EmptyState, ErrorState, Loading } from '@/components/States';
// import { colors, radius, space, type } from '@/theme';
// import { fullTimestamp, whatsappNumber } from '@/lib/format';
// import { getEnquiry, setReplied } from '@/lib/enquiries';
// import type { Enquiry } from '@/lib/types';

// export default function EnquiryDetailScreen() {
//   // Route params arrive as strings even when the value looked like a number in
//   // the path — a reliable first bug on any [id] route.
//   const { id } = useLocalSearchParams<{ id: string }>();

//   const [enquiry, setEnquiry] = useState<Enquiry | null>(null);
//   const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
//   const [error, setError] = useState<string | null>(null);
//   const [busy, setBusy] = useState(false);

//   const load = useCallback(async () => {
//     try {
//       setEnquiry(await getEnquiry(id));
//       setStatus('ready');
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Could not load this enquiry.');
//       setStatus('error');
//     }
//   }, [id]);

//   useFocusEffect(
//     useCallback(() => {
//       load();
//     }, [load]),
//   );

//   async function toggleReplied() {
//     if (!enquiry) return;
//     const next = !enquiry.replied;
//     const previous = enquiry;

//     setBusy(true);
//     // Optimistic: flip immediately so the tap feels instant, then roll back if
//     // the server disagrees. On a Nigerian mobile connection the round trip is
//     // long enough that waiting for it feels like the button didn't work.
//     setEnquiry({ ...enquiry, replied: next });
//     try {
//       setEnquiry(await setReplied(enquiry.id, next));
//     } catch (err) {
//       setEnquiry(previous);
//       Alert.alert("Couldn't save", err instanceof Error ? err.message : 'Please try again.');
//     } finally {
//       setBusy(false);
//     }
//   }

//   async function open(url: string) {
//     try {
//       await Linking.openURL(url);
//     } catch {
//       // Happens when the phone has no app for the scheme — no WhatsApp, no
//       // dialler on a tablet. Failing loudly beats a tap that does nothing.
//       Alert.alert('Nothing to open this with', 'No app on this phone can handle that link.');
//     }
//   }

//   if (status === 'loading') return <Loading label="" />;
//   if (status === 'error') return <ErrorState message={error ?? ''} onRetry={load} />;
//   if (!enquiry) {
//     return (
//       <EmptyState
//         title="Enquiry not found"
//         body="It may have been deleted, or this link belongs to another account."
//       />
//     );
//   }

//   const wa = whatsappNumber(enquiry.phone);
//   const mailSubject = encodeURIComponent('Re: your enquiry');
//   const mailBody = encodeURIComponent(`Hi ${enquiry.name},\n\n`);

//   return (
//     <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
//       <View style={styles.head}>
//         <View style={[styles.status, enquiry.replied ? styles.statusDone : styles.statusNew]}>
//           <Text
//             style={[
//               styles.statusText,
//               enquiry.replied ? styles.statusTextDone : styles.statusTextNew,
//             ]}
//           >
//             {enquiry.replied ? '✓ HANDLED' : '● NEEDS A REPLY'}
//           </Text>
//         </View>
//         <Text style={styles.name}>{enquiry.name}</Text>
//         <Text style={styles.time}>{fullTimestamp(enquiry.received_at)}</Text>
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.cardLabel}>MESSAGE</Text>
//         {/* selectable so the owner can copy a date or a guest count straight out */}
//         <Text style={styles.message} selectable>
//           {enquiry.message}
//         </Text>
//       </View>

//       <View style={styles.card}>
//         <Text style={styles.cardLabel}>CONTACT</Text>
//         <ContactRow
//           label="Email"
//           value={enquiry.email}
//           onPress={() => open(`mailto:${enquiry.email}`)}
//         />
//         <ContactRow
//           label="Phone"
//           value={enquiry.phone || 'Not given'}
//           onPress={enquiry.phone ? () => open(`tel:${enquiry.phone}`) : undefined}
//         />
//         <ContactRow label="Came from" value={enquiry.source || 'website'} />
//       </View>

//       <View style={styles.actions}>
//         <Button
//           label={enquiry.replied ? 'Mark as unanswered' : 'Mark as handled'}
//           variant={enquiry.replied ? 'secondary' : 'primary'}
//           onPress={toggleReplied}
//           loading={busy}
//         />
//         <Button
//           label="Reply by email"
//           variant="secondary"
//           onPress={() => open(`mailto:${enquiry.email}?subject=${mailSubject}&body=${mailBody}`)}
//         />
//         {wa ? (
//           <Button
//             label="Message on WhatsApp"
//             variant="secondary"
//             onPress={() => open(`https://wa.me/${wa}`)}
//           />
//         ) : null}
//       </View>
//     </ScrollView>
//   );
// }

// function ContactRow({
//   label,
//   value,
//   onPress,
// }: {
//   label: string;
//   value: string;
//   onPress?: () => void;
// }) {
//   const body = (
//     <View style={styles.contactRow}>
//       <Text style={styles.contactLabel}>{label}</Text>
//       <Text style={[styles.contactValue, onPress && styles.contactLink]} numberOfLines={1}>
//         {value}
//       </Text>
//     </View>
//   );

//   if (!onPress) return body;

//   return (
//     <Pressable onPress={onPress} style={({ pressed }) => (pressed ? styles.pressed : undefined)}>
//       {body}
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: colors.bg },
//   content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },

//   head: { gap: space.sm },
//   status: {
//     alignSelf: 'flex-start',
//     paddingVertical: 6,
//     paddingHorizontal: space.md,
//     borderRadius: radius.pill,
//   },
//   statusNew: { backgroundColor: colors.alertSoft },
//   statusDone: { backgroundColor: colors.accentSoft },
//   statusText: { ...type.label },
//   statusTextNew: { color: colors.alert },
//   statusTextDone: { color: colors.accent },
//   name: { ...type.display, color: colors.ink },
//   time: { ...type.small, color: colors.muted },

//   card: {
//     backgroundColor: colors.surface,
//     borderRadius: radius.lg,
//     borderWidth: 1,
//     borderColor: colors.border,
//     padding: space.lg,
//     gap: space.md,
//   },
//   cardLabel: { ...type.label, color: colors.muted },
//   // 24px line height on 16px text — this gets read on a phone in a hurry.
//   message: { ...type.body, color: colors.ink, lineHeight: 24 },

//   contactRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
//   contactLabel: { ...type.small, color: colors.muted, width: 90 },
//   contactValue: { ...type.body, color: colors.ink, flex: 1 },
//   contactLink: { color: colors.accent, fontWeight: '600' },
//   pressed: { opacity: 0.6 },

//   actions: { gap: space.md },
// });
