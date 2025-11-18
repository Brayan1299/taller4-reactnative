import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./screens/LoginScreen";
import AnimalsListScreen from "./screens/AnimalsListScreen";
import CreateAnimalScreen from "./screens/CreateAnimalScreen";
import EditAnimalScreen from "./screens/EditAnimalScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="AnimalsList" component={AnimalsListScreen} options={{ title: "Animales" }} />
        <Stack.Screen name="CreateAnimal" component={CreateAnimalScreen} options={{ title: "Crear Animal" }} />
        <Stack.Screen name="EditAnimal" component={EditAnimalScreen} options={{ title: "Editar Animal" }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
