// import { Ionicons } from '@expo/vector-icons';
// import { Tabs } from 'expo-router';

// import { colors, type } from '@/theme';

// /**
//  * The tab bar.
//  *
//  * The parentheses in the folder name `(tabs)` mean "group these files without
//  * adding a segment to the URL" — the inbox lives at `/`, not `/tabs`.
//  */
// export default function TabsLayout() {
//   return (
//     <Tabs
//       screenOptions={{
//         headerShown: false,
//         tabBarActiveTintColor: colors.accent,
//         tabBarInactiveTintColor: colors.muted,
//         tabBarStyle: {
//           backgroundColor: colors.surface,
//           borderTopColor: colors.border,
//         },
//         tabBarLabelStyle: { ...type.label, letterSpacing: 0.2, textTransform: 'none' },
//       }}
//     >
//       <Tabs.Screen
//         name="index"
//         options={{
//           title: 'Inbox',
//           tabBarIcon: ({ color, size }) => <Ionicons name="mail" color={color} size={size} />,
//         }}
//       />
//       <Tabs.Screen
//         name="account"
//         options={{
//           title: 'Account',
//           tabBarIcon: ({ color, size }) => (
//             <Ionicons name="person-circle" color={color} size={size} />
//           ),
//         }}
//       />
//     </Tabs>
//   );
// }
