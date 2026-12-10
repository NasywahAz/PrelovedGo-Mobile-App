import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import type { ColorValue, OpaqueColorValue } from "react-native";

const hijau = "#2E8B57";
const abu = "#777777";

function resolveIconColor(color: ColorValue): string | OpaqueColorValue {
  if (color == null || typeof color === "number") {
    return abu;
  }
  return color;
}

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: hijau,
        tabBarInactiveTintColor: abu,
        tabBarStyle: { height: 62, paddingTop: 6, paddingBottom: 6 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={resolveIconColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="tambah-barang"
        options={{
          title: "Jual",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="add-circle-outline"
              size={size}
              color={resolveIconColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "Chat",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={size}
              color={resolveIconColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="keranjang"
        options={{
          title: "Keranjang",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="cart-outline"
              size={size}
              color={resolveIconColor(color)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: "Profil",
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person-outline"
              size={size}
              color={resolveIconColor(color)}
            />
          ),
        }}
      />
    </Tabs>
  );
}
