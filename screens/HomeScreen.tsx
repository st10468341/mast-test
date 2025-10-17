import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, MenuItem } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'> & {
    menuItems: MenuItem[];
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const HomeScreen: React.FC<Props> = ({ navigation, menuItems }) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const [isNavigating, setIsNavigating] = useState(false); // prevent double tap

    const handlePressIn = () => {
        Animated.timing(scaleAnim, {
            toValue: 0.95,
            duration: 100,
            useNativeDriver: true,
        }).start();
    };

    const handlePressOut = () => {
        if (isNavigating) return;
        setIsNavigating(true);
        Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 100,
            useNativeDriver: true,
        }).start(() => {
            navigation.navigate('AddScreen');
            setIsNavigating(false);
        });
    };

    return (
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.title}>Menu</Text>
                <Text style={styles.counter}>Total items: {menuItems.length}</Text>
                {menuItems.length === 0 && <Text style={styles.text}>No items yet. Add something!</Text>}
                {menuItems.map((item, index) => (
                    <View key={index} style={styles.menuItem}>
                        <Text style={styles.itemName}>{item.name} ({item.course})</Text>
                        <Text style={styles.itemDescription}>{item.description}</Text>
                        <Text style={styles.itemPrice}>R{item.price}</Text>
                    </View>
                ))}
            </ScrollView>

            <AnimatedPressable
                style={[styles.button, { transform: [{ scale: scaleAnim }] }]}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
            >
                <Text style={styles.buttonText}>Add to Menu</Text>
            </AnimatedPressable>
        </View>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#4e8ef7' },
    scrollContent: { padding: 20, paddingBottom: 140 },
    title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 10, textAlign: 'center' },
    counter: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 20, textAlign: 'center' },
    text: { color: '#fff', fontSize: 16, textAlign: 'center', marginBottom: 10 },
    menuItem: { backgroundColor: '#fff', borderRadius: 10, padding: 15, marginBottom: 10 },
    itemName: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
    itemDescription: { fontSize: 16, marginBottom: 5 },
    itemPrice: { fontSize: 16, fontWeight: 'bold', color: '#4e8ef7' },
    button: { backgroundColor: '#fff', paddingVertical: 12, borderRadius: 10, alignItems: 'center', margin: 20 },
    buttonText: { color: '#4e8ef7', fontWeight: 'bold', fontSize: 16 },
});
