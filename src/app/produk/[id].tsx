import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

import type { ApiBarang } from "../../types/barang";

export default function DetailProduk() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [barang, setBarang] = useState<ApiBarang | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const ambilDetailBarang = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
          throw new Error("Gagal mengambil detail produk");
        }

        const data: ApiBarang = await response.json();

        setBarang(data);
      } catch (error) {
        setError(error instanceof Error ? error.message : "Terjadi kesalahan");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      ambilDetailBarang();
    }
  }, [id]);

  if (isLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <ActivityIndicator size="large" color="#2E8B57" />
        <Text style={{ marginTop: 12 }}>Memuat detail produk...</Text>
      </View>
    );
  }

  if (error || !barang) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>{error || "Barang tidak ditemukan."}</Text>

        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#2E8B57", marginTop: 12 }}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: "#FFFFFF" }}
      contentContainerStyle={{ padding: 20 }}
    >
      <Pressable
        onPress={() => router.back()}
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <Ionicons name="arrow-back" size={24} color="#2E8B57" />
        <Text style={{ marginLeft: 8, fontSize: 16 }}>Kembali</Text>
      </Pressable>

      <Image
        source={{ uri: barang.thumbnail }}
        style={{
          width: "100%",
          height: 220,
          backgroundColor: "#D8F3E2",
          borderRadius: 12,
          marginBottom: 20,
        }}
        resizeMode="contain"
      />

      <Text style={{ fontSize: 23, fontWeight: "bold" }}>{barang.title}</Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          color: "#2E8B57",
          marginTop: 12,
        }}
      >
        US$ {barang.price.toLocaleString("en-US")}
      </Text>

      <Text style={{ marginTop: 16, fontSize: 16 }}>
        Kategori: {barang.category}
      </Text>

      <Text style={{ marginTop: 12, fontSize: 16 }}>Deskripsi:</Text>

      <Text style={{ marginTop: 8, fontSize: 15, lineHeight: 23 }}>
        {barang.description}
      </Text>
    </ScrollView>
  );
}
