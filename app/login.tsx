// import { useState } from 'react';
// import {
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
//   type TextInputProps,
// } from 'react-native';

// import { Button } from '@/components/Button';
// import { colors, radius, space, type } from '@/theme';
// import { useAuth } from '@/context/AuthContext';

// export default function LoginScreen() {
//   const { signIn } = useAuth();

//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState<string | null>(null);
//   const [busy, setBusy] = useState(false);

//   const canSubmit = email.trim().length > 0 && password.length > 0 && !busy;

//   async function handleSubmit() {
//     if (!canSubmit) return;
//     setError(null);
//     setBusy(true);
//     try {
//       await signIn(email, password);
//       // No router.replace here on purpose: AuthContext hears the state change,
//       // the Stack.Protected guard flips, and the router swaps the tree itself.
//       // One source of truth for "am I in".
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Could not sign in.');
//     } finally {
//       setBusy(false);
//     }
//   }

//   return (
//     <KeyboardAvoidingView
//       style={styles.flex}
//       // Android already pans the window; on iOS nothing moves unless you ask.
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
//         <View style={styles.header}>
//           <Text style={styles.brand}>ENQUIRIES</Text>
//           <Text style={styles.title}>Sign in</Text>
//           <Text style={styles.subtitle}>
//             Every message from your website, on your phone, the moment it arrives.
//           </Text>
//         </View>

//         <View style={styles.form}>
//           <Field
//             label="Email"
//             value={email}
//             onChangeText={setEmail}
//             placeholder="you@yourbusiness.com"
//             keyboardType="email-address"
//             autoCapitalize="none"
//             autoComplete="email"
//             textContentType="emailAddress"
//           />
//           <Field
//             label="Password"
//             value={password}
//             onChangeText={setPassword}
//             placeholder="••••••••"
//             secureTextEntry
//             autoCapitalize="none"
//             autoComplete="password"
//             textContentType="password"
//             onSubmitEditing={handleSubmit}
//             returnKeyType="go"
//           />

//           {error ? (
//             <View style={styles.errorBox}>
//               <Text style={styles.errorText}>{error}</Text>
//             </View>
//           ) : null}

//           <Button
//             label="Sign in"
//             onPress={handleSubmit}
//             loading={busy}
//             disabled={!canSubmit}
//             style={styles.submit}
//           />
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// function Field({ label, ...inputProps }: TextInputProps & { label: string }) {
//   const [focused, setFocused] = useState(false);
//   return (
//     <View style={styles.field}>
//       <Text style={styles.fieldLabel}>{label}</Text>
//       <TextInput
//         {...inputProps}
//         onFocus={() => setFocused(true)}
//         onBlur={() => setFocused(false)}
//         placeholderTextColor={colors.muted}
//         style={[styles.input, focused && styles.inputFocused]}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   flex: { flex: 1, backgroundColor: colors.bg },
//   container: { flexGrow: 1, justifyContent: 'center', padding: space.xl, gap: space.xxl },

//   header: { gap: space.sm },
//   brand: { ...type.label, color: colors.accent },
//   title: { ...type.display, color: colors.ink },
//   subtitle: { ...type.body, color: colors.muted, lineHeight: 22 },

//   form: { gap: space.lg },
//   field: { gap: space.sm },
//   fieldLabel: { ...type.label, color: colors.inkSoft },
//   input: {
//     height: 50,
//     borderRadius: radius.md,
//     borderWidth: 1,
//     borderColor: colors.border,
//     backgroundColor: colors.surface,
//     paddingHorizontal: space.lg,
//     ...type.body,
//     color: colors.ink,
//   },
//   inputFocused: { borderColor: colors.accent },

//   errorBox: {
//     backgroundColor: colors.dangerSoft,
//     borderRadius: radius.md,
//     padding: space.md,
//   },
//   errorText: { ...type.small, color: colors.danger },

//   submit: { marginTop: space.xs },
// });
