import { Text, View } from "react-native";

export default function ChatTab() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center", padding: 24, backgroundColor: "#FFFFFF" }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", color: "#2E8B57" }}>Chat</Text>
      <Text style={{ marginTop: 8, color: "#777777", textAlign: "center" }}>Fitur chat akan dikembangkan pada tahap berikutnya.</Text>
    </View>
  );
}
