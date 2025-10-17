1. Introduction
In this part of the POE I will give a blueprint and walkthorugh of how I plan to develop a cross-platform mobile app for Christoffel, a personal chef who is renowned for his personalized food experiences. The app will allow Christoffel to easily update and manage his digital menu so that his clients are always able to view his latest creations. The app is to be developed using React Native for both iOS and Android compatibility.
In this initial section of the Portfolio of Evidence, I will design the user interface (UI) of the app, include sketches of every screen, discuss the navigation flow, and outline how the UI will be realized in React Native.
Based on the requirements, the application will have the following screens:
2.1 Home Screen
•	Displays the complete menu with all items added.
•	Shows the total number of menu items.
•	Shows the average price per course (final PoE only).
•	Provides navigation buttons to the Add Menu Item Screen and Filter by Course Screen.
2.2 Add Menu Item Screen
•	Allows the chef to enter the details of a dish:
o	Dish Name (text input)
o	Description (text input, multiline)
o	Course selection (dropdown picker: Starters, Mains, Desserts)
o	Price (numeric input)
•	Includes a button to add the dish to the list.
•	Displays a list of added dishes with an option to remove dishes.
2.3 Filter by Course Screen
•	Allows guests to filter the menu by course (e.g., view only starters).
•	Uses either a dropdown or buttons to select the course.
•	Displays the filtered list of dishes based on the selected course.
3. Wireframe Sketches
The following sketches illustrate the design of the three main screens:
•	Home Screen: Shows menu, total items, average prices, and navigation buttons.
•	Add Menu Item Screen: Includes input form and remove item option.
•	Filter by Course Screen: Provides filtering options and filtered results.
  
4. Navigation Flow
The navigation flow of the app is shown below:
Home Screen
   Add Menu Item Screen
   Filter by Course Screen
•	From the Home Screen, the user can go to either Add Menu Item or Filter by Course.
•	Both screens will have a back button to return to the Home Screen.
5. React Native Implementation Plan
5.1 Home Screen
•	Imports: View, Text, FlatList, Button, StyleSheet.
•	Implementation Details:
o	Use FlatList to display the menu dynamically.
o	Store menu items in a useState array.
o	Calculate total number of dishes using menuItems.length.
o	For average price per course, filter the array by course and calculate the mean.
o	Navigation handled with react-navigation.
5.2 Add Menu Item Screen
•	Imports: TextInput, Button, Picker (or react-native-picker-select).
•	Implementation Details:
o	Inputs will be controlled using useState.
o	New items added to the array using setMenuItems([...menuItems, newItem]).
o	Removing items will use .filter() to update the array.
o	Validation for numeric price input (keyboardType="numeric").
5.3 Filter by Course Screen
•	Imports: FlatList, Button, Picker.
•	Implementation Details:
o	Dropdown or buttons used to select the course.
o	Filter the menuItems array using .filter(item => item.course === selectedCourse).
o	Display results in FlatList.
6. Considerations When Designing in React Native
•	State Management: Use useState for managing menu items; later, Context could be used to share state across screens.
•	Navigation: Implement navigation using react-navigation/native and stack navigation.
•	Styling: Use StyleSheet.create() for consistent styling across screens.
•	Performance: Use FlatList instead of ScrollView for rendering menu items, as it handles large lists efficiently.
•	User Experience: Ensure forms are clear, with proper labels and validation to prevent incorrect inputs.
7. Conclusion
In this first part of the POE, I worked on the user interface of the chef's electronic menu program. Three screens were central: the Home Screen, Add Menu Item Screen, and Filter by Course Screen. Wireframe sketches were drawn to demonstrate the design, and a navigation diagram shows how the screens are connected. Finally, an implementation plan was drawn up detailing how React Native elements such as FlatList, TextInput, and Picker would be utilized to construct the interface.
This preparation will serve as the foundation for Part 2, when the app begins being implemented for the first time.
