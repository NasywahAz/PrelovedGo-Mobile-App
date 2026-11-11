import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="home" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="produk/index" />
      <Stack.Screen name="produk/[id]" />
    </Stack>
  );
}
