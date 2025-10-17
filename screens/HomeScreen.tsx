import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: Props) {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Menu</Text>
            <Pressable
                style={styles.button}
                onPress={() => navigation.navigate('AddScreen')}
            >
                <Text style={styles.buttonText}>Add to Menu</Text>
            </Pressable>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#4e8ef7', alignItems: 'center', justifyContent: 'center'
    },
    title: { fontSize: 28, color: '#fff', marginBottom: 20 },
    button: { backgroundColor: '#fff', padding: 15, borderRadius: 10 },
    buttonText: { color: '#4e8ef7', fontWeight: 'bold' },
});