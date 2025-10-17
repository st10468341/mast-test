import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native'; // Wraps the app for navigation
import { createNativeStackNavigator } from '@react-navigation/native-stack'; // Stack-based navigation
import HomeScreen from './screens/HomeScreen'; // Home screen component
import AddScreen from './screens/AddScreen';   // Screen to add new menu items

// Type definition for a menu item
export interface MenuItem {
  name: string;        // Dish name
  description: string; // Dish description
  course: string;      // Course type (Starter/Main/Dessert)
  price: string;       // Price as string
}

// Navigation stack parameter types
export type RootStackParamList = {
  Home: undefined;       // Home screen takes no params
  AddScreen: undefined;  // AddScreen takes no params
};

// Create a stack navigator typed with RootStackParamList
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  // State to hold all menu items; only in-memory, not persistent
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  return (
    // NavigationContainer wraps all screens and enables navigation
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: true }}>
        {/* Home screen */}
        <Stack.Screen name="Home">
          {props => (
            // Pass menuItems and setter to HomeScreen so it can display and update the menu
            <HomeScreen
              {...props}
              menuItems={menuItems}
              setMenuItems={setMenuItems}
            />
          )}
        </Stack.Screen>

        {/* AddScreen */}
        <Stack.Screen name="AddScreen">
          {props => (
            // Pass only the setter function so AddScreen can add items
            <AddScreen {...props} setMenuItems={setMenuItems} />
          )}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}