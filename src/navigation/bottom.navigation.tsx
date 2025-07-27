// criar uma navigation bottom com tabs
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { HomeScreen } from "../screens/Home";
import MenuScreens from "../screens/Menu"; // Import the MenuScreens component
import WorkoutScreen from "../screens/Workout"; // Import the WorkoutScreen component

const Tab = createBottomTabNavigator();

// função para mostra o titulo para a home, se for de manha mostrar um bom dias, a tarde um boa tarde e a noite um boa noite, por exemplo Bom dia, Carlos!
const getGreeting = () => {
  const currentHour = new Date().getHours();
  const userName = "Carlos"; // Substitua pelo nome do usuário

  if (currentHour < 12) {
    return `Bom dia, ${userName}!`;
  } else if (currentHour < 18) {
    return `Boa tarde, ${userName}!`;
  } else {
    return `Boa noite, ${userName}!`;
  }
};

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: getGreeting(),
          tabBarLabel: "Inicio",
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons
              name={focused ? "home" : "home-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Workout"
        component={WorkoutScreen}
        options={{
          title: "Meus Treinos",
          tabBarLabel: "Treinos",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "fitness" : "fitness-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Menu"
        component={MenuScreens}
        options={{
          title: getGreeting(),
          tabBarLabel: "Menu",
          tabBarIcon: ({ color, size, focused }) => (
            <Ionicons
              name={focused ? "menu" : "menu-outline"}
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
