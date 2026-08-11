import { useState } from "react"
import {View, Text, Button, StyleSheet, TextInput, FlatList, Pressable} from "react-native"
export default function Home (){
    const [task, setTask] = useState("")
    const [tasks, setTasks] = useState<{text: string, completed: boolean}[]>([])
    function addTask (){
        if (task.trim() === "") return;
        setTasks([...tasks, {text:task, completed: false}])
        setTask("")
    }
    function deleteTask (indexToDelete: number): void {
        const updatedTasks = tasks.filter(
            (item, index ) => index !== indexToDelete
        )
        setTasks(updatedTasks)
        window.confirm("Delete this task?")
    }
    function toggleCompleted (indexToToggle: number): void {
        const updatedTasks = tasks.map((task,index) => {
            if (index === indexToToggle){
                return{
                    ...task,
                    completed: !task.completed,
                }
            }
            return task
        })
        setTasks(updatedTasks)}
    return (
        <View style = {styles.container}>
            <Text style = {styles.title}>My Todo App</Text>
            <TextInput 
                placeholder = "Create a Task"
                value = {task}
                onChangeText = {setTask}
                style = {styles.input}
            />
            <Button title = "Add task" onPress = {addTask}/>
            <FlatList 
                data = {tasks}
                keyExtractor = {(item, index) => index.toString()}
                renderItem = {({item, index}) => (
                    <View style= {{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 8}}>
                       <span style= {{
                        textDecoration: item.completed ? "line-through": "none",
                        color: item.completed ? "gray": "black",
                        }}>{item.text}</span>
                        <button onClick = {() => toggleCompleted(index)}>Complete</button>
                        <Pressable style={styles.deleteButton} onPress={() => deleteTask(index)}>
                            <Text style={{color: 'white', fontWeight: 'bold'}}>Delete</Text>
                        </Pressable>
                    </View>
                )}
            />
        </View>
    )
}
const styles = StyleSheet.create({
    container: {
        flex:1,
        padding:10,
        marginTop:60,
    },
    title:{
        fontSize :28,
        fontWeight: "bold",
        marginBottom: 20,
    },
    input:{
        borderWidth: 1,
        borderColor: "#8888",
        padding: 10,
        marginBottom: 10,
        borderRadius: 8,
    },
    task:{
        fontSize:20,
        marginTop:15,
    },
    deleteButton:{
        backgroundColor: "#ff4444",
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 6,
    }
})









































//     const [count, setCount] = useState (0)
//     return (
//         <View style = {styles.container}>
//             <Text style = {{
//                 fontSize : 30,
//                 color: count > 10? "blue" : "black"}}
//             >
//                 Count: {count}
//             </Text>
//             <Button title = "Increase" onPress = {() => setCount(count + 1)}/>
//             <View style = {{height:10}}/>
//             <Button title = "Decrease" onPress = {() => {
//                 if (count > 0){
//                  setCount(count - 1)}
//                 }}/>
//             <View style = {{height:10}}/>
//             <Button title = "*5" onPress = {() => setCount(count * 5)}/>
//             <View style = {{height:10}}/>
//             <Button title = "Reset" onPress = {() => setCount(0)}/>
//         </View>
//     )
// }
// const styles = StyleSheet.create({
//     container:{
//         flex:1,
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "yellow",
//         borderRadius: 30,
//         margin: 130
//     },
//     text:{
//         fontSize: 30,
//         marginBottom: 20,
//         color: "red"
//     }
// })
























































// import { useCallback, useMemo, useState } from 'react';
// import { useFocusEffect, useRouter } from 'expo-router';
// import { FlatList, RefreshControl, StyleSheet, Text, View } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { EnquiryCard } from '@/components/EnquiryCard';
// import { EmptyState, ErrorState, Loading } from '@/components/States';
// import { FilterChips } from '@/components/FilterChips';
// import { StatStrip } from '@/components/StatStrip';
// import { colors, radius, space, type } from '@/theme';
// import { DEMO_MODE, listEnquiries, summarise } from '@/lib/enquiries';
// import type { Enquiry, EnquiryFilter } from '@/lib/types';

// export default function InboxScreen() {
//   const router = useRouter();
//   // This screen hides the navigator header, so it owns its own top inset —
//   // otherwise the title sits under the status bar / notch.
//   const insets = useSafeAreaInsets();

//   const [rows, setRows] = useState<Enquiry[]>([]);
//   const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
//   const [error, setError] = useState<string | null>(null);
//   const [refreshing, setRefreshing] = useState(false);
//   const [filter, setFilter] = useState<EnquiryFilter>('all');

//   const load = useCallback(async ({ isRefresh = false } = {}) => {
//     if (isRefresh) setRefreshing(true);
//     try {
//       const data = await listEnquiries();
//       setRows(data);
//       setStatus('ready');
//       setError(null);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : 'Could not load enquiries.');
//       // A failed refresh keeps the rows already on screen — throwing away good
//       // data because one poll failed is worse than showing slightly stale data.
//       if (!isRefresh) setStatus('error');
//     } finally {
//       setRefreshing(false);
//     }
//   }, []);

//   // Refetch whenever this screen comes back into focus, so returning from the
//   // detail screen shows the handled state without a manual pull.
//   useFocusEffect(
//     useCallback(() => {
//       load();
//     }, [load]),
//   );

//   const stats = useMemo(() => summarise(rows), [rows]);

//   const counts = useMemo(
//     () => ({
//       all: rows.length,
//       new: stats.unanswered,
//       done: rows.length - stats.unanswered,
//     }),
//     [rows.length, stats.unanswered],
//   );

//   const visible = useMemo(() => {
//     if (filter === 'new') return rows.filter((row) => !row.replied);
//     if (filter === 'done') return rows.filter((row) => row.replied);
//     return rows;
//   }, [rows, filter]);

//   if (status === 'loading') return <Loading label="Fetching enquiries…" />;
//   if (status === 'error') return <ErrorState message={error ?? ''} onRetry={() => load()} />;

//   return (
//     <View style={styles.screen}>
//       <FlatList
//         data={visible}
//         keyExtractor={(item) => item.id}
//         contentContainerStyle={[styles.list, { paddingTop: insets.top + space.lg }]}
//         // gap on contentContainerStyle would also pad the header; a separator
//         // keeps the spacing strictly between rows.
//         ItemSeparatorComponent={() => <View style={{ height: space.md }} />}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => load({ isRefresh: true })}
//             tintColor={colors.accent}
//             colors={[colors.accent]}
//           />
//         }
//         ListHeaderComponent={
//           <View style={styles.header}>
//             <View>
//               <Text style={styles.eyebrow}>INBOX</Text>
//               <Text style={styles.title}>Enquiries</Text>
//             </View>

//             {DEMO_MODE ? (
//               <View style={styles.demoBanner}>
//                 <Text style={styles.demoText}>
//                   Sample data — add your Supabase keys to .env to see real enquiries.
//                 </Text>
//               </View>
//             ) : null}

//             <StatStrip unanswered={stats.unanswered} thisWeek={stats.thisWeek} />

//             <FilterChips value={filter} onChange={setFilter} counts={counts} />

//             {/* A refresh that failed while rows are still on screen: warn,
//                 don't blank the list. */}
//             {error ? <Text style={styles.staleWarning}>Couldn't refresh — {error}</Text> : null}
//           </View>
//         }
//         ListEmptyComponent={
//           <EmptyState
//             title={filter === 'new' ? 'Nothing waiting' : 'No enquiries yet'}
//             body={
//               filter === 'new'
//                 ? 'Every enquiry has been answered. Good.'
//                 : 'When someone fills in the form on your website, it lands here within seconds.'
//             }
//           />
//         }
//         renderItem={({ item }) => (
//           <EnquiryCard
//             enquiry={item}
//             onPress={() => router.push(`/enquiry/${item.id}`)}
//           />
//         )}
//       />
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: colors.bg },
//   list: { padding: space.lg, paddingBottom: space.xxl, flexGrow: 1 },

//   header: { gap: space.lg, marginBottom: space.lg },
//   eyebrow: { ...type.label, color: colors.accent },
//   title: { ...type.display, color: colors.ink },

//   demoBanner: {
//     backgroundColor: colors.accentSoft,
//     borderRadius: radius.md,
//     padding: space.md,
//   },
//   demoText: { ...type.small, color: colors.accentInk },

//   staleWarning: { ...type.small, color: colors.danger },
// });
