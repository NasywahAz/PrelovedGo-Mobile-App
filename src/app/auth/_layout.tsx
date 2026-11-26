import type { Session } from "@supabase/supabase-js";
import { Stack, useRouter, useSegments, type Href } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { supabase } from "../../../lib/supabase";

export default function RootLayout() {
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const periksaSesi = async () => {
      const { data, error } = await supabase.auth.getSession();

      if (error) {
        console.log("Gagal memeriksa sesi:", error.message);
      }

      setSession(data.session);
      setIsLoading(false);
    };

    periksaSesi();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const beradaDiAuth = segments[0] === "auth";

    if (!session && !beradaDiAuth) {
      router.replace("/auth/login");
    } else if (session && beradaDiAuth) {
      router.replace("/(tabs)" as Href);
    }
  }, [session, isLoading, segments, router]);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#2E8B57" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="auth" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="produk" />
      <Stack.Screen name="chat/[id]" />
    </Stack>
  );
}
