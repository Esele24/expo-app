// import { ScrollView, StyleSheet, Text, View } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { Button } from '@/components/Button';
// import { DEMO_MODE } from '@/lib/enquiries';
// import { colors, radius, space, type } from '@/theme';
// import { useAuth } from '@/context/AuthContext';

// export default function AccountScreen() {
//   const insets = useSafeAreaInsets();
//   const { email, signOut } = useAuth();

//   return (
//     <ScrollView
//       style={styles.screen}
//       contentContainerStyle={[styles.content, { paddingTop: insets.top + space.lg }]}
//     >
//       <View>
//         <Text style={styles.eyebrow}>ACCOUNT</Text>
//         <Text style={styles.title}>Settings</Text>
//       </View>

//       <View style={styles.card}>
//         <Row label="Signed in as" value={email ?? 'Demo mode — no account'} />
//         <Row label="Data source" value={DEMO_MODE ? 'Sample data' : 'Supabase'} />
//       </View>

//       {DEMO_MODE ? (
//         <View style={styles.note}>
//           <Text style={styles.noteText}>
//             This app is running on sample data. Fill in .env with your Supabase URL and anon key,
//             then restart the dev server — Expo bakes those values in at bundle time and will not
//             pick up a change while it is running.
//           </Text>
//         </View>
//       ) : (
//         <Button label="Sign out" variant="secondary" onPress={signOut} />
//       )}
//     </ScrollView>
//   );
// }

// function Row({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.row}>
//       <Text style={styles.rowLabel}>{label}</Text>
//       <Text style={styles.rowValue} numberOfLines={1}>
//         {value}
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: colors.bg },
//   content: { padding: space.lg, gap: space.lg, paddingBottom: space.xxl },

//   eyebrow: { ...type.label, color: colors.accent },
//   title: { ...type.display, color: colors.ink },

//   card: {
//     backgroundColor: colors.surface,
//     borderRadius: radius.lg,
//     borderWidth: 1,
//     borderColor: colors.border,
//     padding: space.lg,
//     gap: space.md,
//   },
//   row: { flexDirection: 'row', alignItems: 'center', gap: space.md },
//   rowLabel: { ...type.small, color: colors.muted, width: 110 },
//   rowValue: { ...type.body, color: colors.ink, flex: 1 },

//   note: { backgroundColor: colors.accentSoft, borderRadius: radius.md, padding: space.lg },
//   noteText: { ...type.small, color: colors.accentInk, lineHeight: 19 },
// });
