import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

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

export default function Produk() {
  return (
    <View style={{ flex: 1, backgroundColor: "#FFFFFF", padding: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 16 }}>
        Semua Barang Preloved
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {daftarBarang.map((barang) => (
          <Pressable
            key={barang.id}
            onPress={() => router.push(`/produk/${barang.id}`)}
            style={{
              flexDirection: "row",
              padding: 12,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: "#DDDDDD",
              borderRadius: 10,
            }}
          >
            <View
              style={{
                width: 75,
                height: 75,
                backgroundColor: "#D8F3E2",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: 8,
                marginRight: 12,
              }}
            >
              <Ionicons name="image-outline" size={35} color="#2E8B57" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                {barang.nama}
              </Text>
              <Text style={{ color: "#777", marginTop: 4 }}>
                {barang.kondisi}
              </Text>
              <Text
                style={{
                  color: "#2E8B57",
                  fontWeight: "bold",
                  marginTop: 4,
                }}
              >
                Rp{barang.harga.toLocaleString("id-ID")}
              </Text>
              <Text style={{ color: "#777", marginTop: 2 }}>
                {barang.lokasi}
              </Text>
            </View>

            <Ionicons name="chevron-forward" size={20} color="#777" />
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
