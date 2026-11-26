import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  View,
} from "react-native";
import { supabase } from "../../../lib/supabase";

export default function ProfileTab() {
  const [isLoading, setIsLoading] = useState(false);

  const handleLogout = async () => {
    Alert.alert(
      "Konfirmasi Logout",
      "Apakah kamu yakin ingin keluar dari akun?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              setIsLoading(true);

              const { error } = await supabase.auth.signOut();

              if (error) {
                Alert.alert("Logout Gagal", error.message);
                return;
              }

              router.replace("/auth/login");
            } catch (error) {
              Alert.alert(
                "Kesalahan",
                error instanceof Error
                  ? error.message
                  : "Terjadi kesalahan saat logout.",
              );
            } finally {
              setIsLoading(false);
            }
          },
        },
      ],
    );
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: "#FFFFFF",
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          color: "#2E8B57",
          marginBottom: 12,
        }}
      >
        Profil
      </Text>

      <Text style={{ color: "#777777", marginBottom: 30 }}>
        Selamat datang di PrelovedGo!
      </Text>

      <Pressable
        onPress={handleLogout}
        disabled={isLoading}
        style={{
          backgroundColor: "#D9534F",
          paddingVertical: 14,
          paddingHorizontal: 40,
          borderRadius: 8,
          opacity: isLoading ? 0.6 : 1,
        }}
      >
        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
            Logout
          </Text>
        )}
      </Pressable>
    </View>
  );
}
