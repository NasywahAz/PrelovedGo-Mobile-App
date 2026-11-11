import { router } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, Text, TextInput, View } from "react-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log("TOMBOL LOGIN DITEKAN");

    if (email.trim() === "" || password.trim() === "") {
      Alert.alert("Peringatan", "Email dan password harus diisi.");
      return;
    }

    router.replace("/home");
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
        style={{
          backgroundColor: "#2E8B57",
          padding: 15,
          borderRadius: 8,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#FFFFFF", fontWeight: "bold" }}>Login</Text>
      </Pressable>
    </View>
  );
}
