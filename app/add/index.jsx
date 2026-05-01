import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
    Alert,
    Keyboard,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from "react-native";

// Suggestions for quick add
const SUGGESTIONS = [
    { id: 1, name: "Gym", icon: "fitness", color: "#ef4444" },
    { id: 2, name: "Read", icon: "book", color: "#6366f1" },
    { id: 3, name: "Meditation", icon: "leaf", color: "#10b981" },
    { id: 4, name: "Water", icon: "water", color: "#3b82f6" },
];

export default function Add() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [goal, setGoal] = useState("");
    const [time, setTime] = useState("");

    useEffect(() => {
        const now = new Date();
        setTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }));
    }, []);

    const save = async () => {
        if (!title.trim()) {
            Alert.alert("Wait!", "Habit ka naam toh batao bhai!");
            return;
        }

        try {
            const now = new Date();
            const old = await AsyncStorage.getItem("HABITS");
            let list = old ? JSON.parse(old) : [];

            const newItem = {
                id: Date.now().toString(),
                text: title.trim(),
                goal: goal.trim() || "Daily",
                reminder: time,
                done: false,
                createdAt: now.toISOString(),
                displayDate: now.toLocaleDateString('en-GB'),
            };

            await AsyncStorage.setItem("HABITS", JSON.stringify([...list, newItem]));
            router.back();
        } catch (error) {
            Alert.alert("Error", "Save nahi ho paya!");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
                <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                    <View style={styles.inner}>

                        {/* 1. Header with Gradient Feel */}
                        <View style={styles.topBar}>
                            <TouchableOpacity onPress={() => router.back()} style={styles.roundBackBtn}>
                                <Ionicons name="close" size={24} color="#1e293b" />
                            </TouchableOpacity>
                            <Text style={styles.mainTitle}>Create New</Text>
                            <View style={{ width: 40 }} />
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* 2. Quick Suggestions Section */}
                            <Text style={styles.sectionLabel}>Quick Suggestions</Text>
                            <View style={styles.suggestionRow}>
                                {SUGGESTIONS.map((item) => (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[styles.suggestionChip, title === item.name && { borderColor: item.color, backgroundColor: item.color + '10' }]}
                                        onPress={() => setTitle(item.name)}
                                    >
                                        <Ionicons name={item.icon} size={18} color={item.color} />
                                        <Text style={[styles.suggestionText, title === item.name && { color: item.color }]}>{item.name}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>

                            {/* 3. Modern Inputs */}
                            <View style={styles.formCard}>
                                <View style={styles.inputBox}>
                                    <Text style={styles.inputLabel}>Habit Name</Text>
                                    <TextInput
                                        style={styles.textInput}
                                        placeholder="Kya shuru karna hai?"
                                        value={title}
                                        onChangeText={setTitle}
                                    />
                                </View>

                                <View style={styles.divider} />

                                <View style={styles.inputBox}>
                                    <Text style={styles.inputLabel}>Your Daily Goal</Text>
                                    <TextInput
                                        style={styles.textInput}
                                        placeholder="e.g. 30 Minutes"
                                        value={goal}
                                        onChangeText={setGoal}
                                    />
                                </View>

                                <View style={styles.divider} />

                                <View style={styles.inputBox}>
                                    <Text style={styles.inputLabel}>Reminder Time</Text>
                                    <TouchableOpacity style={styles.timePickerPlaceholder}>
                                        <Text style={styles.timeValue}>{time}</Text>
                                        <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.motivationBox}>
                                <Text style={styles.motivationText}>
                                    "Success is the sum of small efforts, repeated day in and day out."
                                </Text>
                            </View>
                        </ScrollView>

                        <TouchableOpacity activeOpacity={0.9} onPress={save} style={styles.mainActionBtn}>
                            <Text style={styles.btnText}>Add to My List</Text>
                        </TouchableOpacity>

                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#f1f5f9" }, // Light grey background
    inner: { flex: 1, paddingHorizontal: 20 },
    topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 15, marginBottom: 25 },
    roundBackBtn: { width: 45, height: 45, borderRadius: 22.5, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
    mainTitle: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
    sectionLabel: { fontSize: 13, fontWeight: '700', color: '#64748b', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 15, marginLeft: 5 },
    suggestionRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 30 },
    suggestionChip: {
        flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', paddingHorizontal: 14, paddingVertical: 10,
        borderRadius: 15, gap: 6, borderWidth: 1.5, borderColor: 'transparent'
    },
    suggestionText: { fontSize: 14, fontWeight: '600', color: '#334155' },
    formCard: { backgroundColor: '#fff', borderRadius: 25, padding: 5, overflow: 'hidden' },
    inputBox: { padding: 18 },
    inputLabel: { fontSize: 12, fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', marginBottom: 6 },
    textInput: { fontSize: 17, fontWeight: '600', color: '#1e293b' },
    divider: { height: 1, backgroundColor: '#f1f5f9', marginHorizontal: 20 },
    timePickerPlaceholder: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    timeValue: { fontSize: 17, fontWeight: '600', color: '#6366f1' },
    motivationBox: { marginTop: 25, padding: 20, alignItems: 'center' },
    motivationText: { textAlign: 'center', color: '#94a3b8', fontStyle: 'italic', fontSize: 13, lineHeight: 20 },
    mainActionBtn: {
        backgroundColor: '#6366f1', padding: 20, borderRadius: 22, alignItems: 'center',
        marginBottom: 20, shadowColor: "#6366f1", shadowOpacity: 0.3, shadowRadius: 10, elevation: 5
    },
    btnText: { color: '#fff', fontSize: 18, fontWeight: '800' }
});