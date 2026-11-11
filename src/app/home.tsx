import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { styles } from "../constants/styles";

type KategoriBarang = "Elektronik" | "Fashion" | "Alat Tulis";

type KondisiBarang =
  | "Bekas - Seperti Baru"
  | "Bekas - Sangat Baik"
  | "Bekas - Baik";

type FilterKategori = "Semua" | KategoriBarang;

interface Barang {
  id: number;
  nama: string;
  kondisi: KondisiBarang;
  harga: number;
  lokasi: string;
  kategori: KategoriBarang;
}

const daftarBarang: Barang[] = [
  {
    id: 1,
    nama: "Laptop Asus VivoBook",
    kondisi: "Bekas - Sangat Baik",
    harga: 10000000,
    lokasi: "Batu",
    kategori: "Elektronik",
  },
  {
    id: 2,
    nama: "Kemeja Flanel",
    kondisi: "Bekas - Seperti Baru",
    harga: 85000,
    lokasi: "Malang",
    kategori: "Fashion",
  },
  {
    id: 3,
    nama: "iPhone 13",
    kondisi: "Bekas - Sangat Baik",
    harga: 6500000,
    lokasi: "Malang",
    kategori: "Elektronik",
  },
  {
    id: 4,
    nama: "Tas Ransel Kuliah",
    kondisi: "Bekas - Baik",
    harga: 150000,
    lokasi: "Batu",
    kategori: "Fashion",
  },
  {
    id: 5,
    nama: "Buku Catatan A5",
    kondisi: "Bekas - Seperti Baru",
    harga: 20000,
    lokasi: "Malang",
    kategori: "Alat Tulis",
  },
  {
    id: 6,
    nama: "Headset Gaming",
    kondisi: "Bekas - Sangat Baik",
    harga: 250000,
    lokasi: "Malang",
    kategori: "Elektronik",
  },
];

const daftarKategori: KategoriBarang[] = [
  "Elektronik",
  "Fashion",
  "Alat Tulis",
];

const formatHarga = (harga: number): string => {
  return "Rp" + harga.toLocaleString("id-ID");
};

export default function Home() {
  const [kataKunci, setKataKunci] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState<FilterKategori>("Semua");
  const [barangTersedia, setBarangTersedia] = useState<Barang[]>([]);

  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setBarangTersedia(daftarBarang);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const barangDitampilkan = barangTersedia.filter((barang) => {
    const cocokNama = barang.nama
      .toLowerCase()
      .includes(kataKunci.toLowerCase());

    const cocokKategori =
      kategoriAktif === "Semua" || barang.kategori === kategoriAktif;

    return cocokNama && cocokKategori;
  });

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#777" />

        <TextInput
          placeholder="Cari barang preloved..."
          placeholderTextColor="#999"
          style={styles.searchInput}
          value={kataKunci}
          onChangeText={setKataKunci}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.sectionTitle}>Kategori</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {(["Semua", ...daftarKategori] as FilterKategori[]).map(
            (kategori) => (
              <Pressable
                key={kategori}
                style={[
                  styles.categoryCard,
                  kategoriAktif === kategori && {
                    backgroundColor: "#D8F3E2",
                  },
                ]}
                onPress={() => setKategoriAktif(kategori)}
              >
                <Ionicons
                  name={
                    kategori === "Semua"
                      ? "grid-outline"
                      : kategori === "Elektronik"
                        ? "phone-portrait-outline"
                        : kategori === "Fashion"
                          ? "shirt-outline"
                          : "create-outline"
                  }
                  size={26}
                  color="#2E8B57"
                />

                <Text style={styles.categoryText}>{kategori}</Text>
              </Pressable>
            ),
          )}
        </ScrollView>

        <Text style={styles.sectionTitle}>Barang Preloved</Text>

        {isLoading ? (
          <Text>Memuat barang...</Text>
        ) : barangDitampilkan.length === 0 ? (
          <Text>Barang tidak ditemukan.</Text>
        ) : (
          <View style={styles.productContainer}>
            {barangDitampilkan.map((barang) => (
              <Pressable
                key={barang.id}
                style={styles.productCard}
                onPress={() => router.push(`/produk/${barang.id}`)}
              >
                <View style={styles.productImage}>
                  <Ionicons name="image-outline" size={42} color="#2E8B57" />
                </View>

                <View style={styles.productInfo}>
                  <Text style={styles.productName}>{barang.nama}</Text>

                  <Text style={styles.condition}>
                    Kondisi: {barang.kondisi}
                  </Text>

                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "bold",
                      color: "#2E8B57",
                    }}
                  >
                    {formatHarga(barang.harga)}
                  </Text>

                  <View style={styles.locationContainer}>
                    <Ionicons name="location-outline" size={15} color="#777" />

                    <Text style={styles.location}>{barang.lokasi}</Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.bottomNavigation}>
        <Pressable style={styles.navItem}>
          <Ionicons name="home" size={24} color="#2E8B57" />

          <Text style={styles.activeNavText}>Home</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Ionicons name="chatbubble-outline" size={24} color="#777" />

          <Text style={styles.navText}>Chat</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Ionicons name="cart-outline" size={24} color="#777" />

          <Text style={styles.navText}>Keranjang</Text>
        </Pressable>

        <Pressable style={styles.navItem}>
          <Ionicons name="person-outline" size={24} color="#777" />

          <Text style={styles.navText}>Profile</Text>
        </Pressable>
      </View>
    </View>
  );
}
