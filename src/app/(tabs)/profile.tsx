import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, Pressable, Text, View } from "react-native";
import { useAuth } from "../../contexts/AuthContext";

export default function ProfileTab() {
  const { user, signOut } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  const namaPengguna =
    user?.user_metadata?.nama ||
    user?.user_metadata?.name ||
    user?.user_metadata?.full_name ||
    "Pengguna PrelovedGo";

  const emailPengguna = user?.email || "Email tidak tersedia";

  const handleLogout = () => {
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
              await signOut();
              router.replace("/auth/login");
            } catch (error) {
              Alert.alert(
                "Logout Gagal",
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
      <View
        style={{
          width: 90,
          height: 90,
          borderRadius: 45,
          backgroundColor: "#D8F3E2",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Text style={{ fontSize: 36, color: "#2E8B57", fontWeight: "bold" }}>
          {namaPengguna.charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          color: "#2E8B57",
          marginBottom: 8,
        }}
      >
        {namaPengguna}
      </Text>

      <Text style={{ color: "#777777", marginBottom: 30 }}>
        {emailPengguna}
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
          <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>Logout</Text>
        )}
      </Pressable>
    </View>
  );
}
