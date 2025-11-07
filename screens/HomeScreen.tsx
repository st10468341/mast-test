import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Animated, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, MenuItem } from '../App';

// Props type for HomeScreen
// Combines navigation props from react-navigation and menu state passed from App
type Props = NativeStackScreenProps<RootStackParamList, 'Home'> & {
    menuItems: MenuItem[]; // Current list of menu items
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>; // Function to update menu items
};

// Create an Animated version of Pressable to allow button scaling animations
const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const HomeScreen: React.FC<Props> = ({ navigation, menuItems }) => {
    // Animation value for button scaling
    const scaleAnim = useRef(new Animated.Value(1)).current;

    // State to prevent double-tap navigation
    const [isNavigating, setIsNavigating] = useState(false);

    // Function called when button is pressed in (finger down)
    // Shrinks the button slightly to provide feedback
    const handlePressIn = () => {
        Animated.timing(scaleAnim, {
            toValue: 0.95, // shrink slightly
            duration: 100, // animation lasts 100ms
            useNativeDriver: true, // run animation on native thread
        }).start();
    };

    // Function called when button is released (finger up)
    // Restores button size and navigates to AddScreen
    const handlePressOut = () => {
        if (isNavigating) return; // prevent multiple navigations if pressed quickly
        setIsNavigating(true); // mark navigation in progress
        Animated.timing(scaleAnim, {
            toValue: 1, // restore original size
            duration: 100,
            useNativeDriver: true,
        }).start(() => {
            navigation.navigate('AddScreen'); // go to AddScreen
            setIsNavigating(false); // reset navigation flag
        });
    };

    return (
        <View style={styles.container}>
            {/* Scrollable area for menu items */}
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Screen title */}
                <Text style={styles.title}>Menu</Text>

                {/* Display number of menu items */}
                <Text style={styles.counter}>Total items: {menuItems.length}</Text>

                {/* Show a message if no items exist yet */}
                {menuItems.length === 0 && <Text style={styles.text}>No items yet. Add something!</Text>}

                {/* Map over menuItems array and display each item */}
                {menuItems.map((item, index) => (
                    <View key={index} style={styles.menuItem}>
                        <Text style={styles.itemName}>
                            {item.name} ({item.course})
                        </Text>
                        <Text style={styles.itemDescription}>{item.description}</Text>
                        <Text style={styles.itemPrice}>R{item.price}</Text>
                    </View>
                ))}
            </ScrollView>

            {/* Add to Menu button with scale animation */}
            <AnimatedPressable
                style={[styles.button, { transform: [{ scale: scaleAnim }] }]} // apply scale animation
                onPressIn={handlePressIn} // shrink on press
                onPressOut={handlePressOut} // restore and navigate on release
            >
                <Text style={styles.buttonText}>Add to Menu</Text>
            </AnimatedPressable>
        </View>
    );
};

export default HomeScreen;

// Styles for HomeScreen components
const styles = StyleSheet.create({
    container: {
        flex: 1,                 // take full screen height
        backgroundColor: '#4e8ef7', // blue background
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 140, // extra space at bottom so Add button doesn't overlap content
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 10,
        textAlign: 'center',
    },
    counter: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 20,
        textAlign: 'center',
    },
    text: {
        color: '#fff',
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 10,
    },
    menuItem: {
        backgroundColor: '#fff',
        borderRadius: 10,
        padding: 15,
        marginBottom: 10,
    },
    itemName: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 5,
    },
    itemDescription: {
        fontSize: 16,
        marginBottom: 5,
    },
    itemPrice: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#4e8ef7',
    },
    button: {
        backgroundColor: '#fff',
        paddingVertical: 12,
        borderRadius: 10,
        alignItems: 'center',
        margin: 20,
    },
    buttonText: {
        color: '#4e8ef7',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
