import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';
import { Picker } from '@react-native-picker/picker';
type Props = NativeStackScreenProps<RootStackParamList, 'AddScreen'>;
const [selectedCourse, setSelectedCourse] = useState('');
const [price, setPrice] = useState('');

export default function AddScreen({ navigation }: Props) {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add Menu Item</Text>
            <Text>Name</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />
            <Text>Description</Text>
            <TextInput style={styles.input} value={description} onChangeText={setDescription} />

            <Pressable style={styles.button} onPress={() => navigation.goBack()}>
                <Text style={styles.buttonText}>Add</Text>
            </Pressable>
            <Text>Course</Text>
            <Picker selectedValue={selectedCourse} onValueChange={setSelectedCourse}>
                <Picker.Item label="Starter" value="Starter" />
                <Picker.Item label="Main" value="Main" />
                <Picker.Item label="Dessert" value="Dessert" />
            </Picker>

            <Text>Price</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter price"
                keyboardType="numeric"
                value={price}
                onChangeText={text => setPrice(text.replace(/[^0-9.]/g, ''))}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: '#f7a54e' },
    title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20 },
    input: { backgroundColor: '#fff', padding: 10, marginBottom: 10, borderRadius: 10 },
    button: { backgroundColor: '#000', padding: 15, borderRadius: 10, marginTop: 10 },
    buttonText: { color: '#fff', fontWeight: 'bold', textAlign: 'center' },
});
