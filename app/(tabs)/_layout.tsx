import { Tabs } from "expo-router";
import { CalendarDays, Home, User } from "lucide-react-native";
import { Text, View } from "react-native";

function TabItem({ focused, icon: Icon, label }: any) {
  return (
    <View
      style={{
        marginTop:22,
        marginBottom: -8,
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 1,
        width: 90,
      }}
    >
      <Icon
        size={24}
        strokeWidth={2}
        color={focused ? "#0F3B69" : "#A0A0A0"}
      />

      <Text
        style={{
          fontSize: 13,
          marginTop: 2,
          color: focused ? "#0F3B69" : "#A0A0A0",
          fontWeight: focused ? "600" : "400",
        }}
      >
        {label}
      </Text>

      {/* Indicador inferior */}
      {focused && (
        <View
          style={{
            marginTop: 4,
            width: 28,
            height: 4,
            borderRadius: 10,
            backgroundColor: "#0F3B69",
          }}
        />
      )}
    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
    screenOptions={{
    headerShown: false,
    tabBarShowLabel: false,
    tabBarStyle: {
      position: "absolute",
      marginHorizontal: 15,
      marginBottom: 30,
      borderRadius: 30,
      height: 70,
      backgroundColor: "#ffffffff",
      shadowColor: "#000",
      borderTopWidth: .5,
      elevation: 0,
      paddingTop: 0,
    },
    tabBarItemStyle: {
      justifyContent: "center",
      alignItems: "center",
    },
  }}
>
      <Tabs.Screen
        name="home"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem focused={focused} icon={Home} label="Home" />
          ),
        }}
      />

      <Tabs.Screen
        name="agendamento"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem
              focused={focused}
              icon={CalendarDays}
              label="Agenda"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="perfil"
        options={{
          tabBarIcon: ({ focused }) => (
            <TabItem focused={focused} icon={User} label="Perfil" />
          ),
        }}
      />
    </Tabs>
  );
}