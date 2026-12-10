import * as Linking from "expo-linking";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";
import { supabase } from "../../../lib/supabase";

export default function Register() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasiPassword, setKonfirmasiPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async () => {
    if (
      nama.trim() === "" ||
      email.trim() === "" ||
      password === "" ||
      konfirmasiPassword === ""
    ) {
      Alert.alert("Peringatan", "Semua kolom harus diisi.");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Peringatan", "Password minimal 6 karakter.");
      return;
    }

    if (password !== konfirmasiPassword) {
      Alert.alert("Peringatan", "Konfirmasi password tidak cocok.");
      return;
    }

    try {
      setIsLoading(true);

      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            nama: nama.trim(),
          },
          emailRedirectTo: Linking.createURL("auth/callback"),
        },
      });

      if (error) {
        Alert.alert("Register Gagal", error.message);
        return;
      }

      if (!data.session) {
        Alert.alert(
          "Registrasi Berhasil",
          "Silakan periksa email untuk melakukan konfirmasi akun.",
          [{ text: "OK", onPress: () => router.replace("/auth/login") }],
        );
        return;
      }

      Alert.alert("Berhasil", "Akun PrelovedGo berhasil dibuat!", [
        { text: "OK", onPress: () => router.replace("/") },
      ]);
    } catch (error) {
      Alert.alert(
        "Kesalahan",
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan saat registrasi.",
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
        Buat akun baru
      </Text>

      <Text style={{ marginBottom: 6 }}>Nama Lengkap</Text>
      <TextInput
        placeholder="Masukkan nama lengkap"
        value={nama}
        onChangeText={setNama}
        style={{
          borderWidth: 1,
          borderColor: "#CCC",
          borderRadius: 8,
          padding: 12,
          marginBottom: 16,
        }}
      />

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
          marginBottom: 16,
        }}
      />

      <Text style={{ marginBottom: 6 }}>Konfirmasi Password</Text>
      <TextInput
        placeholder="Ulangi password"
        value={konfirmasiPassword}
        onChangeText={setKonfirmasiPassword}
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
        onPress={handleRegister}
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
          {isLoading ? "Memproses..." : "Register"}
        </Text>
      </Pressable>
    </View>
  );
}
