import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, Text, View } from "react-native";

const daftarBarang = [
  {
    id: 1,
    nama: "Laptop Asus VivoBook",
    kondisi: "Bekas - Sangat Baik",
    harga: 10000000,
    lokasi: "Batu",
  },
  {
    id: 2,
    nama: "Kemeja Flanel",
    kondisi: "Bekas - Seperti Baru",
    harga: 85000,
    lokasi: "Malang",
  },
  {
    id: 3,
    nama: "iPhone 13",
    kondisi: "Bekas - Sangat Baik",
    harga: 6500000,
    lokasi: "Malang",
  },
  {
    id: 4,
    nama: "Tas Ransel Kuliah",
    kondisi: "Bekas - Baik",
    harga: 150000,
    lokasi: "Batu",
  },
  {
    id: 5,
    nama: "Buku Catatan A5",
    kondisi: "Bekas - Seperti Baru",
    harga: 20000,
    lokasi: "Malang",
  },
  {
    id: 6,
    nama: "Headset Gaming",
    kondisi: "Bekas - Sangat Baik",
    harga: 250000,
    lokasi: "Malang",
  },
];

export default function DetailProduk() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const barang = daftarBarang.find((item) => item.id === Number(id));

  if (!barang) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Barang tidak ditemukan.</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={{ color: "#2E8B57", marginTop: 12 }}>Kembali</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF", padding: 20 }}>
      <Pressable
        onPress={() => router.back()}
        style={{ flexDirection: "row", alignItems: "center", marginBottom: 24 }}
      >
        <Ionicons name="arrow-back" size={24} color="#2E8B57" />
        <Text style={{ marginLeft: 8, fontSize: 16 }}>Kembali</Text>
      </Pressable>

      <View
        style={{
          height: 200,
          backgroundColor: "#D8F3E2",
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 12,
          marginBottom: 20,
        }}
      >
        <Ionicons name="image-outline" size={80} color="#2E8B57" />
      </View>

      <Text style={{ fontSize: 23, fontWeight: "bold" }}>{barang.nama}</Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          color: "#2E8B57",
          marginTop: 12,
        }}
      >
        Rp{barang.harga.toLocaleString("id-ID")}
      </Text>

      <Text style={{ marginTop: 16, fontSize: 16 }}>
        Kondisi: {barang.kondisi}
      </Text>

      <Text style={{ marginTop: 8, fontSize: 16 }}>
        Lokasi: {barang.lokasi}
      </Text>
    </View>
  );
}
