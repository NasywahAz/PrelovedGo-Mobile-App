import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";
import { useEffect, useState } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { supabase } from "../../../lib/supabase";
import { styles } from "../../constants/styles";

const kategoriBarang = ["Elektronik", "Fashion", "Alat Tulis", "Lainnya"];

const pilihanKondisi = ["Baru", "Seperti Baru", "Bekas"];

export default function TambahBarang() {
  // State formulir
  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("");
  const [kondisi, setKondisi] = useState("");

  // State lokasi
  const [lokasi, setLokasi] = useState("");
  const [memuatLokasi, setMemuatLokasi] = useState(false);
  const [errorLokasi, setErrorLokasi] = useState("");

  // State foto
  const [foto, setFoto] = useState<string | null>(null);

  // State penyimpanan
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);

  // Fungsi deteksi lokasi
  const deteksiLokasi = async () => {
    try {
      setMemuatLokasi(true);
      setErrorLokasi("");

      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setErrorLokasi("Izin lokasi tidak diberikan.");
        return;
      }

      const posisi = await Location.getCurrentPositionAsync({});

      const alamat = await Location.reverseGeocodeAsync({
        latitude: posisi.coords.latitude,
        longitude: posisi.coords.longitude,
      });

      if (alamat.length > 0) {
        const dataAlamat = alamat[0];

        const hasilLokasi = [
          dataAlamat.district,
          dataAlamat.subregion,
          dataAlamat.city,
        ]
          .filter(Boolean)
          .filter((item, index, array) => array.indexOf(item) === index)
          .join(", ");

        setLokasi(
          hasilLokasi ||
            `${posisi.coords.latitude.toFixed(5)}, ${posisi.coords.longitude.toFixed(5)}`,
        );
      } else {
        setErrorLokasi("Alamat tidak ditemukan.");
      }
    } catch (error) {
      console.log("ERROR LOKASI:", error);
      setErrorLokasi("Gagal mendeteksi lokasi.");
    } finally {
      setMemuatLokasi(false);
    }
  };

  // Fungsi memilih foto dari galeri
  const pilihFoto = async () => {
    try {
      const hasil = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!hasil.canceled) {
        setFoto(hasil.assets[0].uri);
      }
    } catch (error) {
      console.log("ERROR PILIH FOTO:", error);
      Alert.alert("Gagal", "Tidak dapat membuka galeri.");
    }
  };

  // Deteksi lokasi ketika halaman dibuka
  useEffect(() => {
    deteksiLokasi();
  }, []);

  // Fungsi menyimpan barang ke Supabase
  const simpanBarang = async () => {
    if (
      !nama.trim() ||
      !deskripsi.trim() ||
      !harga.trim() ||
      !kategori ||
      !kondisi ||
      !lokasi
    ) {
      Alert.alert("Peringatan", "Semua informasi barang harus diisi.");
      return;
    }

    const hargaAngka = Number(harga);

    if (!Number.isFinite(hargaAngka) || hargaAngka <= 0) {
      Alert.alert("Peringatan", "Masukkan harga yang valid.");
      return;
    }

    try {
      setSedangMenyimpan(true);

      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        Alert.alert("Gagal", "Silakan login terlebih dahulu.");
        return;
      }

      const { error } = await supabase.from("products").insert({
        seller_id: user.id,
        nama: nama.trim(),
        deskripsi: deskripsi.trim(),
        harga: hargaAngka,
        kategori,
        kondisi,
        lokasi,
        status: "tersedia",
      });

      if (error) {
        console.log("ERROR SIMPAN BARANG:", error);
        Alert.alert("Gagal", error.message);
        return;
      }

      Alert.alert("Berhasil", "Barang berhasil ditambahkan!");
    } catch (error) {
      console.log("ERROR:", error);
      Alert.alert("Gagal", "Terjadi kesalahan saat menyimpan barang.");
    } finally {
      setSedangMenyimpan(false);
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 40,
      }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.sectionTitle}>Jual Barang</Text>

      <Text style={{ marginBottom: 16, color: "#777" }}>
        Lengkapi informasi barang yang ingin kamu jual.
      </Text>

      {/* Foto Barang */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Foto Barang</Text>

      <Pressable
        onPress={pilihFoto}
        style={{
          height: 150,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: "#2E8B57",
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
          overflow: "hidden",
        }}
      >
        {foto ? (
          <Image
            source={{ uri: foto }}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        ) : (
          <>
            <Ionicons name="camera-outline" size={36} color="#2E8B57" />
            <Text style={{ color: "#2E8B57", marginTop: 8 }}>
              Tambahkan Foto
            </Text>
          </>
        )}
      </Pressable>

      {/* Nama Barang */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Nama Barang</Text>

      <TextInput
        placeholder="Contoh: Laptop Asus VivoBook"
        value={nama}
        onChangeText={setNama}
        style={inputStyle}
      />

      {/* Deskripsi */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Deskripsi</Text>

      <TextInput
        placeholder="Jelaskan kondisi dan detail barang..."
        value={deskripsi}
        onChangeText={setDeskripsi}
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        style={[inputStyle, { height: 100 }]}
      />

      {/* Harga */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Harga (Rp)</Text>

      <TextInput
        placeholder="Contoh: 150000"
        value={harga}
        onChangeText={setHarga}
        keyboardType="numeric"
        style={inputStyle}
      />

      {/* Kategori */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Kategori</Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20,
        }}
      >
        {kategoriBarang.map((item) => (
          <Pressable
            key={item}
            onPress={() => setKategori(item)}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 14,
              borderRadius: 20,
              backgroundColor: kategori === item ? "#D8F3E2" : "#F1F1F1",
              borderWidth: 1,
              borderColor: kategori === item ? "#2E8B57" : "#DDD",
            }}
          >
            <Text
              style={{
                color: kategori === item ? "#2E8B57" : "#555",
              }}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Kondisi */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>
        Kondisi Barang
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20,
        }}
      >
        {pilihanKondisi.map((item) => (
          <Pressable
            key={item}
            onPress={() => setKondisi(item)}
            style={{
              paddingVertical: 10,
              paddingHorizontal: 14,
              borderRadius: 20,
              backgroundColor: kondisi === item ? "#D8F3E2" : "#F1F1F1",
              borderWidth: 1,
              borderColor: kondisi === item ? "#2E8B57" : "#DDD",
            }}
          >
            <Text
              style={{
                color: kondisi === item ? "#2E8B57" : "#555",
              }}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Lokasi Barang */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Lokasi Barang</Text>

      <View
        style={{
          padding: 14,
          backgroundColor: "#F1F1F1",
          borderRadius: 10,
          marginBottom: 24,
        }}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <Ionicons name="location-outline" size={22} color="#2E8B57" />

          <Text style={{ marginLeft: 8, flex: 1, color: "#555" }}>
            {memuatLokasi
              ? "Mendeteksi lokasi..."
              : lokasi || "Lokasi belum tersedia"}
          </Text>
        </View>

        {errorLokasi !== "" && (
          <Text style={{ color: "red", marginTop: 8 }}>{errorLokasi}</Text>
        )}

        <Pressable onPress={deteksiLokasi} style={{ marginTop: 12 }}>
          <Text style={{ color: "#2E8B57", fontWeight: "bold" }}>
            Deteksi Ulang Lokasi
          </Text>
        </Pressable>
      </View>

      {/* Tombol Simpan */}
      <Pressable
        style={{
          backgroundColor: "#2E8B57",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={simpanBarang}
        disabled={sedangMenyimpan}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          {sedangMenyimpan ? "Menyimpan..." : "Simpan Barang"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const inputStyle = {
  borderWidth: 1,
  borderColor: "#DDD",
  borderRadius: 10,
  padding: 13,
  marginBottom: 20,
  backgroundColor: "white" as const,
};
