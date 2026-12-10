import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { styles } from "../../constants/styles";

const kategoriBarang = ["Elektronik", "Fashion", "Alat Tulis", "Lainnya"];

const pilihanKondisi = ["Baru", "Seperti Baru", "Bekas"];

export default function TambahBarang() {
  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [harga, setHarga] = useState("");
  const [kategori, setKategori] = useState("");
  const [kondisi, setKondisi] = useState("");

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 20, paddingBottom: 40 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.sectionTitle}>Jual Barang</Text>

      <Text style={{ marginBottom: 16, color: "#777" }}>
        Lengkapi informasi barang yang ingin kamu jual.
      </Text>

      {/* Foto Barang */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Foto Barang</Text>

      <Pressable
        style={{
          height: 150,
          borderWidth: 1,
          borderStyle: "dashed",
          borderColor: "#2E8B57",
          borderRadius: 12,
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 20,
        }}
      >
        <Ionicons name="camera-outline" size={36} color="#2E8B57" />
        <Text style={{ color: "#2E8B57", marginTop: 8 }}>Tambahkan Foto</Text>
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
            <Text style={{ color: kategori === item ? "#2E8B57" : "#555" }}>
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
            <Text style={{ color: kondisi === item ? "#2E8B57" : "#555" }}>
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Lokasi sementara */}
      <Text style={{ fontWeight: "bold", marginBottom: 8 }}>Lokasi Barang</Text>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 14,
          backgroundColor: "#F1F1F1",
          borderRadius: 10,
          marginBottom: 24,
        }}
      >
        <Ionicons name="location-outline" size={22} color="#2E8B57" />
        <Text style={{ marginLeft: 8, color: "#777" }}>
          Lokasi akan dideteksi otomatis
        </Text>
      </View>

      {/* Tombol Simpan */}
      <Pressable
        style={{
          backgroundColor: "#2E8B57",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={() => {}}
      >
        <Text style={{ color: "white", fontWeight: "bold", fontSize: 16 }}>
          Simpan Barang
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
