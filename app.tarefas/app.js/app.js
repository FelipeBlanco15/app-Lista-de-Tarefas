import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./Telas/HomeScreen/HomeScreen";
import LoginScreen from "./Telas/LoginScreen/LoginScreen";
import SuccessScreen from "./Telas/SuccessScreen/SuccessScreen";
import ListaScreen from "./Telas/ListaScreen/ListaScreen";
import SobreScreen from "./Telas/SobreScreen/SobreScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Tela Inicial" }}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Sucesso"
          component={SuccessScreen}
        />

        <Stack.Screen
          name="Lista"
          component={ListaScreen}
        />

        <Stack.Screen
          name="Sobre"
          component={SobreScreen}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}