import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, Alert, Animated } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, MenuItem } from '../App';
import { Picker } from '@react-native-picker/picker';

type Props = NativeStackScreenProps<RootStackParamList, 'AddScreen'> & {
    setMenuItems: React.Dispatch<React.SetStateAction<MenuItem[]>>;
};

const AddScreen: React.FC<Props> = ({ navigation, setMenuItems }) => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [selectedCourse, setSelectedCourse] = useState('Starter'); // default to Starter
    const [price, setPrice] = useState('');

    const scaleAnim = useRef(new Animated.Value(1)).current;
    const [isAdding, setIsAdding] = useState(false); // prevent double press

    const handleAddItem = () => {
        if (!name || !description || !selectedCourse || !price) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (isAdding) return;
        setIsAdding(true);

        const newItem: MenuItem = { name, description, course: selectedCourse, price };
        setMenuItems(prev => [...prev, newItem]);

        Animated.sequence([
            Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
        ]).start(() => {
            setIsAdding(false);
            navigation.goBack();
        });

        setName('');
        setDescription('');
        setSelectedCourse('Starter');
        setPrice('');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Menu Item</Text>

            <Text style={styles.label}>Name</Text>
            <TextInput style={styles.input} placeholder="Enter item name" value={name} onChangeText={setName} />

            <Text style={styles.label}>Description</Text>
            <TextInput style={styles.input} placeholder="Enter item description" value={description} onChangeText={setDescription} />

            <Text style={styles.label}>Course</Text>
            <View style={styles.pickerWrapper}>
                <Picker selectedValue={selectedCourse} onValueChange={setSelectedCourse} style={styles.picker}>
                    <Picker.Item label="Starter" value="Starter" />
                    <Picker.Item label="Main" value="Main" />
                    <Picker.Item label="Dessert" value="Dessert" />
                </Picker>
            </View>

            <Text style={styles.label}>Price</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter price"
                keyboardType="numeric"
                value={price}
                onChangeText={text => {
                    const formatted = text.replace(/[^0-9.]/g, '');
                    const parts = formatted.split('.');
                    setPrice(parts.length > 2 ? parts[0] + '.' + parts[1] : formatted);
                }}
            />

            <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
                <Pressable style={styles.button} onPress={handleAddItem}>
                    <Text style={styles.buttonText}>Add</Text>
                </Pressable>
            </Animated.View>
        </View>
    );
};

export default AddScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#f7a54e', alignItems: 'center', padding: 20 },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#000', textAlign: 'center' },
    label: { fontSize: 18, fontWeight: 'bold', marginTop: 10 },
    input: { width: '100%', backgroundColor: '#fff', borderRadius: 10, paddingVertical: 12, paddingHorizontal: 10, fontSize: 16, marginBottom: 10, textAlign: 'center' },
    pickerWrapper: { width: '100%', backgroundColor: '#fff', borderRadius: 10, height: 50, justifyContent: 'center', marginBottom: 10, overflow: 'hidden' },
    picker: { width: '100%', height: '100%' },
    button: { backgroundColor: '#000', paddingVertical: 15, paddingHorizontal: 50, borderRadius: 10, marginTop: 20 },
    buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
