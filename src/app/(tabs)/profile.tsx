import { Text, View } from "react-native";

export default function ProfileTab() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#FFFFFF" }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "#2E8B57" }}>Profil</Text>
      <Text style={{ marginTop: 8, color: "#777777", textAlign: "center" }}>Fitur profil pengguna akan dikembangkan pada tahap berikutnya.</Text>
    </View>
  );
}
