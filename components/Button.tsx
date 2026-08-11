// import {
//   ActivityIndicator,
//   Pressable,
//   StyleSheet,
//   Text,
//   type StyleProp,
//   type ViewStyle,
// } from 'react-native';

// import { colors, radius, space, type } from '@/theme';

// type Variant = 'primary' | 'secondary' | 'ghost';

// type Props = {
//   label: string;
//   onPress: () => void;
//   variant?: Variant;
//   loading?: boolean;
//   disabled?: boolean;
//   style?: StyleProp<ViewStyle>;
// };

// /**
//  * One button, three looks. Variants live here rather than as ad-hoc styles in
//  * each screen so that "the primary button" means one specific thing everywhere.
//  *
//  * `Pressable` gives a pressed state for free — without visible feedback on tap,
//  * a phone app feels broken even when it is working.
//  */
// export function Button({
//   label,
//   onPress,
//   variant = 'primary',
//   loading = false,
//   disabled = false,
//   style,
// }: Props) {
//   const isDisabled = disabled || loading;

//   return (
//     <Pressable
//       onPress={onPress}
//       disabled={isDisabled}
//       accessibilityRole="button"
//       accessibilityState={{ disabled: isDisabled, busy: loading }}
//       style={({ pressed }) => [
//         styles.base,
//         variantStyles[variant],
//         pressed && !isDisabled && styles.pressed,
//         isDisabled && styles.disabled,
//         style,
//       ]}
//     >
//       {loading ? (
//         <ActivityIndicator color={variant === 'primary' ? '#fff' : colors.accent} />
//       ) : (
//         <Text style={[styles.label, labelStyles[variant]]}>{label}</Text>
//       )}
//     </Pressable>
//   );
// }

// const styles = StyleSheet.create({
//   base: {
//     height: 50, // comfortably above the ~44pt minimum tap target
//     borderRadius: radius.md,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: space.xl,
//   },
//   primary: { backgroundColor: colors.accent },
//   secondary: {
//     backgroundColor: colors.surface,
//     borderWidth: 1,
//     borderColor: colors.border,
//   },
//   ghost: { backgroundColor: 'transparent', height: 40 },

//   pressed: { opacity: 0.75 },
//   disabled: { opacity: 0.5 },

//   label: { ...type.bodyStrong },
//   primaryLabel: { color: '#FFFFFF' },
//   secondaryLabel: { color: colors.ink },
//   ghostLabel: { color: colors.accent },
// });

// // Explicit lookup tables rather than styles[`${variant}Label`] — a template
// // key is `string` to TypeScript, which loses the check that the style exists.
// const variantStyles = {
//   primary: styles.primary,
//   secondary: styles.secondary,
//   ghost: styles.ghost,
// } satisfies Record<Variant, unknown>;

// const labelStyles = {
//   primary: styles.primaryLabel,
//   secondary: styles.secondaryLabel,
//   ghost: styles.ghostLabel,
// } satisfies Record<Variant, unknown>;
