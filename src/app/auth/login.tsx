import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { supabase } from "../../../lib/supabase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Peringatan", "Email dan password harus diisi.");
      return;
    }

    try {
      setIsLoading(true);

      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        Alert.alert("Login Gagal", error.message);
        return;
      }

      console.log("Login berhasil:", data.user?.email);
      console.log("Session tersedia:", !!data.session);

      Alert.alert("Berhasil", "Selamat datang di PrelovedGo!");
      router.replace("/");
    } catch (error) {
      Alert.alert(
        "Kesalahan",
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat login.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        padding: 24,
        backgroundColor: "#FFFFFF",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          color: "#2E8B57",
          textAlign: "center",
          marginBottom: 8,
        }}
      >
        PrelovedGo
      </Text>

      <Text
        style={{
          fontSize: 16,
          textAlign: "center",
          marginBottom: 30,
          color: "#777",
        }}
      >
        Login ke akun kamu
      </Text>

      <Text style={{ marginBottom: 6 }}>Email</Text>
      <TextInput
        placeholder="Masukkan email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        style={{
          borderWidth: 1,
          borderColor: "#CCC",
          borderRadius: 8,
          padding: 12,
          marginBottom: 16,
        }}
      />

      <Text style={{ marginBottom: 6 }}>Password</Text>
      <TextInput
        placeholder="Masukkan password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          borderColor: "#CCC",
          borderRadius: 8,
          padding: 12,
          marginBottom: 24,
        }}
      />

      <Pressable
        onPress={handleLogin}
        disabled={isLoading}
        style={{
          backgroundColor: "#2E8B57",
          padding: 15,
          borderRadius: 8,
          alignItems: "center",
          opacity: isLoading ? 0.6 : 1,
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>
          {isLoading ? "Memproses..." : "Login"}
        </Text>
      </Pressable>
      <Pressable
        onPress={() => router.push("/auth/register")}
        style={{ marginTop: 20, alignItems: "center" }}
      >
        <Text style={{ color: "#2E8B57" }}>Belum punya akun? Register</Text>
      </Pressable>
    </View>
  );
}
