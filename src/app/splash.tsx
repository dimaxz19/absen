import { router } from "expo-router";
import { useEffect } from "react";
import {
    ActivityIndicator,
    Image,
    StyleSheet,
    Text,
    View,
} from "react-native";

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/login");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
  source={require("../../assets/images/favicon.png")}
  style={styles.logo}
/>

      <Text style={styles.title}>
        Atendansi
      </Text>

      <Text style={styles.subtitle}>
        Sistem Absensi Karyawan
      </Text>

      <ActivityIndicator
        size="large"
        color="#2563EB"
        style={{ marginTop: 30 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
  },

  title: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563EB",
    marginTop: 20,
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 10,
  },
});