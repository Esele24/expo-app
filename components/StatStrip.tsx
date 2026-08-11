// import { StyleSheet, Text, View } from 'react-native';

// import { colors, radius, space, type } from '@/theme';

// /**
//  * The two numbers the owner actually cares about, above the fold.
//  *
//  * "Unanswered" is deliberately the loud one — it is the number the monthly
//  * retainer is sold on, and the only one that ever demands an action.
//  */
// export function StatStrip({ unanswered, thisWeek }: { unanswered: number; thisWeek: number }) {
//   return (
//     <View style={styles.row}>
//       <Tile value={unanswered} label="UNANSWERED" alert={unanswered > 0} />
//       <Tile value={thisWeek} label="THIS WEEK" alert={false} />
//     </View>
//   );
// }

// function Tile({ value, label, alert }: { value: number; label: string; alert: boolean }) {
//   return (
//     <View style={[styles.tile, alert && styles.tileAlert]}>
//       <Text style={[styles.value, alert && styles.valueAlert]}>{value}</Text>
//       <Text style={[styles.label, alert && styles.labelAlert]}>{label}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   row: { flexDirection: 'row', gap: space.md },
//   tile: {
//     flex: 1,
//     backgroundColor: colors.surface,
//     borderRadius: radius.lg,
//     borderWidth: 1,
//     borderColor: colors.border,
//     paddingVertical: space.lg,
//     paddingHorizontal: space.lg,
//     gap: space.xs,
//   },
//   tileAlert: { backgroundColor: colors.alertSoft, borderColor: colors.alertBorder },
//   value: { ...type.display, color: colors.ink },
//   valueAlert: { color: colors.alert },
//   label: { ...type.label, color: colors.muted },
//   labelAlert: { color: colors.alert },
// });
