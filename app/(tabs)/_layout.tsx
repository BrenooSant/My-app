import { Tabs } from "expo-router";
import { CalendarDays, Home, User } from "lucide-react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,

        // 🔵 cor ativa azul
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#ffffff",

        // 🎨 estilo da barra
        tabBarStyle: {
          backgroundColor: "#003366",
          borderTopWidth: 0,
          elevation: 10,

          // 🔥 arredondamento
          position: "absolute",
          marginHorizontal: 20,
          marginBottom: 20,
          borderRadius: 40,
          height: 70,
        },

        tabBarItemStyle: {
          paddingVertical: 8,
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Home size={size} color={color} strokeWidth={2} />
          ),
        }}
      />

      <Tabs.Screen
        name="agendamento"
        options={{
          title: "Agenda",
          tabBarIcon: ({ color, size }) => (
            <CalendarDays size={size} color={color} strokeWidth={2} />
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <User size={size} color={color} strokeWidth={2} />
          ),
        }}
      />
    </Tabs>
  );
}