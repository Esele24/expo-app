// import { Pressable, StyleSheet, Text, View } from 'react-native';

// import { colors, radius, space, type } from '@/theme';
// import type { EnquiryFilter } from '@/lib/types';

// const FILTERS: { key: EnquiryFilter; label: string }[] = [
//   { key: 'all', label: 'All' },
//   { key: 'new', label: 'Unanswered' },
//   { key: 'done', label: 'Handled' },
// ];

// type Props = {
//   value: EnquiryFilter;
//   onChange: (next: EnquiryFilter) => void;
//   counts?: Record<EnquiryFilter, number>;
// };

// export function FilterChips({ value, onChange, counts }: Props) {
//   return (
//     <View style={styles.row}>
//       {FILTERS.map((filter) => {
//         const active = filter.key === value;
//         return (
//           <Pressable
//             key={filter.key}
//             onPress={() => onChange(filter.key)}
//             accessibilityRole="tab"
//             accessibilityState={{ selected: active }}
//             style={({ pressed }) => [
//               styles.chip,
//               active && styles.chipActive,
//               pressed && styles.pressed,
//             ]}
//           >
//             <Text style={[styles.text, active && styles.textActive]}>
//               {filter.label}
//               {counts ? ` ${counts[filter.key]}` : ''}
//             </Text>
//           </Pressable>
//         );
//       })}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   row: { flexDirection: 'row', gap: space.sm },
//   chip: {
//     paddingVertical: space.sm,
//     paddingHorizontal: space.lg,
//     borderRadius: radius.pill,
//     backgroundColor: colors.surface,
//     borderWidth: 1,
//     borderColor: colors.border,
//   },
//   chipActive: { backgroundColor: colors.ink, borderColor: colors.ink },
//   pressed: { opacity: 0.7 },
//   text: { ...type.small, fontWeight: '600', color: colors.inkSoft },
//   textActive: { color: '#FFFFFF' },
// });
