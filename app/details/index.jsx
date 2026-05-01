import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Details() {
    const router = useRouter();
    const params = useLocalSearchParams(); // 👈 Saara data yahan se milega

    return (
        <SafeAreaView style={styles.container}>
            {/* Custom Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()}>
                    <Ionicons name="arrow-back" size={28} color="#1e293b" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Habit Stats</Text>
                <View style={{ width: 28 }} />
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                {/* Main Card */}
                <View style={styles.mainCard}>
                    <View style={styles.iconCircle}>
                        <Ionicons name="ribbon" size={40} color="white" />
                    </View>
                    <Text style={styles.habitTitle}>{params.text}</Text>
                    <Text style={styles.statusBadge}>🔥 Active Streak</Text>
                </View>

                {/* Stats Grid */}
                <View style={styles.statsContainer}>
                    <View style={styles.statBox}>
                        <Ionicons name="flag" size={24} color="#6366f1" />
                        <Text style={styles.statLabel}>Daily Goal</Text>
                        <Text style={styles.statValue}>{params.goal}</Text>
                    </View>

                    <View style={styles.statBox}>
                        <Ionicons name="time" size={24} color="#6366f1" />
                        <Text style={styles.statLabel}>Reminder</Text>
                        <Text style={styles.statValue}>{params.reminder}</Text>
                    </View>
                </View>

                {/* Info List */}
                <View style={styles.infoSection}>
                    <View style={styles.infoRow}>
                        <Ionicons name="calendar-outline" size={20} color="#64748b" />
                        <Text style={styles.infoText}>Created on: {params.date}</Text>
                    </View>
                    <View style={styles.infoRow}>
                        <Ionicons name="shield-checkmark-outline" size={20} color="#64748b" />
                        <Text style={styles.infoText}>Status: Keep Going!</Text>
                    </View>
                </View>

                <TouchableOpacity
                    style={styles.editButton}
                    onPress={() => alert("Edit feature coming soon!")}
                >
                    <Text style={styles.editButtonText}>Edit Habit</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f8fafc" },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20
    },
    headerTitle: { fontSize: 18, fontWeight: "700", color: "#1e293b" },
    content: { padding: 20 },
    mainCard: {
        backgroundColor: "#6366f1",
        borderRadius: 30,
        padding: 30,
        alignItems: "center",
        marginBottom: 20
    },
    iconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "rgba(255,255,255,0.2)",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15
    },
    habitTitle: { fontSize: 26, fontWeight: "800", color: "white", marginBottom: 5 },
    statusBadge: { color: "rgba(255,255,255,0.8)", fontSize: 14, fontWeight: "600" },
    statsContainer: { flexDirection: "row", gap: 15, marginBottom: 20 },
    statBox: {
        flex: 1,
        backgroundColor: "white",
        padding: 20,
        borderRadius: 24,
        alignItems: "center",
        elevation: 2,
        shadowColor: "#000",
        shadowOpacity: 0.05,
        shadowRadius: 10
    },
    statLabel: { fontSize: 12, color: "#94a3b8", marginTop: 8, fontWeight: "600" },
    statValue: { fontSize: 16, fontWeight: "700", color: "#1e293b", marginTop: 2 },
    infoSection: { backgroundColor: "white", padding: 20, borderRadius: 24, marginBottom: 30 },
    infoRow: { flexDirection: "row", alignItems: "center", marginBottom: 15, gap: 10 },
    infoText: { color: "#64748b", fontSize: 15, fontWeight: "500" },
    editButton: {
        backgroundColor: "#e2e8f0",
        padding: 18,
        borderRadius: 20,
        alignItems: "center"
    },
    editButtonText: { color: "#475569", fontWeight: "700", fontSize: 16 }
});