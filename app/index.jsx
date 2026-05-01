import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function Index() {
    const router = useRouter();
    const [list, setList] = useState([]);

    useFocusEffect(
        useCallback(() => {
            loadData();
        }, [])
    );

    const loadData = async () => {
        try {
            const data = await AsyncStorage.getItem("HABITS");
            if (data) setList(JSON.parse(data));
        } catch (e) {
            console.error("Error loading habits", e);
        }
    };

    const total = list.length;
    const doneCount = list.filter((item) => item.done).length;
    const progress = total > 0 ? Math.round((doneCount / total) * 100) : 0;

    const handleAction = async (item) => {
        // 1. Mark Done & Update Percent
        const newList = list.map((h) =>
            h.id === item.id ? { ...h, done: true } : h
        );
        setList(newList);
        await AsyncStorage.setItem("HABITS", JSON.stringify(newList));

        // 2. Go to Details Screen
        router.push({
            pathname: "/details",
            params: { ...item, done: "true" },
        });
    };

    const deleteHabit = (id) => {
        Alert.alert("Hata Dein?", "Kya aap ise delete karna chahte hain?", [
            { text: "Nahi", style: "cancel" },
            {
                text: "Delete",
                onPress: async () => {
                    const newList = list.filter((item) => item.id !== id);
                    setList(newList);
                    await AsyncStorage.setItem("HABITS", JSON.stringify(newList));
                },
                style: "destructive",
            },
        ]);
    };

    const renderHabit = ({ item }) => (
        <View style={styles.cardContainer}>
            <TouchableOpacity
                activeOpacity={0.7}
                style={[styles.habitCard, item.done && styles.cardDone]}
                onPress={() => handleAction(item)}
            >
                {/* Modern Status Icon */}
                <View style={[styles.iconBox, item.done ? styles.iconBoxDone : styles.iconBoxPending]}>
                    <Ionicons
                        name={item.done ? "checkmark-done" : "flash-outline"}
                        size={20}
                        color={item.done ? "#fff" : "#6366f1"}
                    />
                </View>

                <View style={styles.info}>
                    <Text style={[styles.habitText, item.done && styles.textDone]}>
                        {item.text}
                    </Text>
                    <View style={styles.badge}>
                        <Text style={styles.badgeText}>{item.goal || "Daily"}</Text>
                    </View>
                </View>

                {/* Vertical Separator */}
                <View style={styles.separator} />

                {/* Inline Delete */}
                <TouchableOpacity onPress={() => deleteHabit(item.id)} style={styles.deleteBtn}>
                    <Ionicons name="trash-outline" size={20} color="#f87171" />
                </TouchableOpacity>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />

            {/* Header Section */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Namaste! 👋</Text>
                    <Text style={styles.title}>Your Habits</Text>
                </View>
                <TouchableOpacity style={styles.addBtn} onPress={() => router.push("/add")}>
                    <Ionicons name="add" size={28} color="white" />
                </TouchableOpacity>
            </View>

            {/* Premium Progress Card */}
            <View style={styles.statsCard}>
                <View style={styles.statsInfo}>
                    <Text style={styles.statsTitle}>Consistency Score</Text>
                    <Text style={styles.statsSub}>{doneCount} of {total} items finished</Text>
                </View>
                <View style={styles.progressCircle}>
                    <Text style={styles.progressText}>{progress}%</Text>
                </View>
            </View>

            <FlatList
                data={list}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={styles.list}
                showsVerticalScrollIndicator={false}
                renderItem={renderHabit}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={{ color: '#94a3b8', fontWeight: '600' }}>No habits yet. Start now!</Text>
                    </View>
                }
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#fdfdff" },
    header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingHorizontal: 24, paddingTop: 20, marginBottom: 20 },
    greeting: { fontSize: 14, color: "#6366f1", fontWeight: "700", letterSpacing: 1 },
    title: { fontSize: 32, fontWeight: "900", color: "#1e293b" },
    addBtn: { backgroundColor: "#1e293b", width: 52, height: 52, borderRadius: 18, justifyContent: "center", alignItems: "center", shadowColor: "#000", shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },

    statsCard: { backgroundColor: "#6366f1", marginHorizontal: 24, padding: 24, borderRadius: 32, flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 25, shadowColor: "#6366f1", shadowOpacity: 0.3, shadowRadius: 15, elevation: 8 },
    statsTitle: { color: "#fff", fontSize: 20, fontWeight: "800" },
    statsSub: { color: "#e0e7ff", fontSize: 13, marginTop: 4, fontWeight: "500" },
    progressCircle: { width: 65, height: 65, borderRadius: 33, backgroundColor: "rgba(255,255,255,0.15)", justifyContent: "center", alignItems: "center", borderWidth: 3, borderColor: "#fff" },
    progressText: { color: "#fff", fontWeight: "900", fontSize: 16 },

    list: { paddingHorizontal: 24, paddingBottom: 30 },
    cardContainer: { marginBottom: 15 },
    habitCard: { backgroundColor: "#fff", flexDirection: "row", alignItems: "center", padding: 18, borderRadius: 24, shadowColor: "#000", shadowOpacity: 0.04, shadowRadius: 10, elevation: 2, borderWidth: 1, borderColor: "#f1f5f9" },
    cardDone: { backgroundColor: "#f8fafc", opacity: 0.8 },

    iconBox: { width: 44, height: 44, borderRadius: 15, justifyContent: "center", alignItems: "center" },
    iconBoxPending: { backgroundColor: "#eef2ff" },
    iconBoxDone: { backgroundColor: "#10b981" },

    info: { flex: 1, marginLeft: 16 },
    habitText: { fontSize: 18, fontWeight: "700", color: "#334155" },
    textDone: { textDecorationLine: "line-through", color: "#94a3b8" },
    badge: { alignSelf: 'flex-start', backgroundColor: '#f1f5f9', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginTop: 4 },
    badgeText: { fontSize: 10, color: '#64748b', fontWeight: '800', textTransform: 'uppercase' },

    separator: { width: 1, height: 30, backgroundColor: "#f1f5f9", marginHorizontal: 15 },
    deleteBtn: { padding: 5 },
    empty: { alignItems: 'center', marginTop: 50 }
});