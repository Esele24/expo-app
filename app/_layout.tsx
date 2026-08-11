// import { Stack } from 'expo-router';
// import { StatusBar } from 'expo-status-bar';
// import { GestureHandlerRootView } from 'react-native-gesture-handler';
// import { SafeAreaProvider } from 'react-native-safe-area-context';

// import { AuthProvider, useAuth } from '@/context/AuthContext';
// import { Loading } from '@/components/States';
// import { colors, type } from '@/theme';

// /**
//  * The root layout — everything in app/ renders inside this.
//  *
//  * Auth gating uses Stack.Protected rather than a redirect. The difference
//  * matters: a guarded screen is not in the navigation state at all when its
//  * guard is false, so there is no back gesture from the login screen into
//  * someone else's enquiries. A redirect only fires after the screen has
//  * already mounted.
//  */
// function RootNavigator() {
//   const { isAuthed, loading } = useAuth();

//   // Blank while the saved session is read out of AsyncStorage, so the app never
//   // flashes the login screen at someone who is already signed in.
//   if (loading) return <Loading label="" />;

//   return (
//     <Stack
//       screenOptions={{
//         headerStyle: { backgroundColor: colors.bg },
//         headerShadowVisible: false,
//         headerTintColor: colors.ink,
//         headerTitleStyle: type.bodyStrong,
//         contentStyle: { backgroundColor: colors.bg },
//       }}
//     >
//       <Stack.Protected guard={isAuthed}>
//         <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
//         <Stack.Screen
//           name="enquiry/[id]"
//           options={{ title: 'Enquiry', headerBackTitle: 'Inbox' }}
//         />
//       </Stack.Protected>

//       <Stack.Protected guard={!isAuthed}>
//         <Stack.Screen name="login" options={{ headerShown: false }} />
//       </Stack.Protected>
//     </Stack>
//   );
// }
import { Stack } from "expo-router";
export default function RootLayout() {
  return (
        <Stack screenOptions={{ headerShown: false }} />
  )
}

    // <GestureHandlerRootView style={{ flex: 1 }}>
    //   <SafeAreaProvider>
    //     <AuthProvider>
    //       <StatusBar style="dark" />
    //       <RootNavigator />
    //     </AuthProvider>
    //   </SafeAreaProvider>
    // </GestureHandlerRootView>