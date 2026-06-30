import { Slot, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View, StyleSheet } from "react-native";
import { useAuth } from "@/hooks/useAuth";

export default function RootLayout() {
  const { user, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    // Jika Firebase masih loading ngecek status login, jangan lakukan redirect dulu
    if (loading) return;

    // Ambil nama halaman saat ini (misal: 'login', 'register', 'splash', atau '(tabs)')
    const currentSegment = segments[0];

    // Cek apakah user sedang berada di dalam grup folder utama (tabs)
    const inTabsGroup = currentSegment === "(tabs)";

    if (!user && inTabsGroup) {
      // 1. Jika BELUM login tapi maksa masuk ke halaman utama -> Tendang ke Splash/Login
      router.replace("/splash"); 
    } else if (user && (currentSegment === "login" || currentSegment === "register" || currentSegment === "splash")) {
      // 2. Jika SUDAH login tapi masih di halaman login/register/splash -> Pindahkan ke Dashboard
      router.replace("/(tabs)");
    }
  }, [user, loading, segments]);

  // Tampilkan loading screen sementara saat aplikasi pertama kali di-refresh
  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return <Slot />;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },
});