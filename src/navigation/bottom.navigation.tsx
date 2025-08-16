// criar uma navigation bottom com tabs
import React from "react";
import { BottomTabBarButtonProps, createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MaterialCommunityIcons, Ionicons } from "@expo/vector-icons";
import { HomeScreen } from "../screens/Home";
import MenuScreens from "../screens/Menu"; // Import the MenuScreens component
import WorkoutScreen from "../screens/Workout"; // Import the WorkoutScreen component
import ReportsScreen from "../screens/Reports"; // Import the ReportsScreen component
import { TouchableOpacity } from "react-native";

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

const renderBarButton = ({ children, onPress, focusable }: BottomTabBarButtonProps) => (
            <TouchableOpacity onPress={onPress} style={{ flex: 1,
              flexDirection: 'column',
              // justifyContent: 'center',
              alignItems: 'center',
              borderTopColor: focusable ? '#1a2a6c' : 'transparent',
              borderTopWidth: focusable ? 2 : 0,
              backgroundColor: focusable ? '#9c3333' : '#fff',
              elevation: 3,
              shadowColor: '#000',
              shadowOffset: {
                width: 0,
                height: 2,
              },
             }} accessible={focusable}>
              {children}
            </TouchableOpacity>
          )

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopWidth: 1,
          borderTopColor: '#e2e8f0',
          // height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarActiveTintColor: '#1a2a6c',
        tabBarInactiveTintColor: '#64748b',
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        // tabBarButton: ({ children, onPress, focusable }) => 
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: getGreeting(),
          tabBarLabel: "Início",
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons
              name={focused ? "home" : "home-outline"}
              color={color}
              size={size}
            />
          ),
          tabBarButton: (props) => renderBarButton({ ...props }),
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
          tabBarButton: (props) => renderBarButton({ ...props }),
        }}
      />
      <Tab.Screen
        name="Reports"
        component={ReportsScreen}
        options={{
          title: "Relatórios",
          tabBarLabel: "Relatórios",
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialCommunityIcons
              name={focused ? "chart-line" : "chart-line-variant"}
              color={color}
              size={size}
            />
          ),
          tabBarButton: (props) => renderBarButton({ ...props }),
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
          tabBarButton: (props) => renderBarButton({ ...props }),
        }}
      />
    </Tab.Navigator>
  );
};

export default BottomTabNavigator;
