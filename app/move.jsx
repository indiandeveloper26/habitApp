
import { useRouter } from 'expo-router';
import { Button, Text, View } from 'react-native';

const move = () => {
    const router = useRouter();

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>

            <Text style={{ fontSize: 20 }}>Home Screen</Text>

            <Button
                title="Go to Add Screen"
                onPress={() => router.push("/")}
            />

        </View>
    )
}

export default move