import { loginUser } from "@/services/auth";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Input Kosong", "Silakan isi email dan kata sandi Anda.");
      return;
    }

    setIsLoading(true);
    try {
      await loginUser(email, password);
      router.replace("/(tabs)");
    } catch (error: any) {
      Alert.alert("Login Gagal", error.message || "Email atau password salah.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoIcon}>🕒</Text>
          </View>
          <Text style={styles.title}>Atendansi</Text>
          <Text style={styles.subtitle}>Sistem Absensi Karyawan Berbasis Mobile</Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>Email Perusahaan</Text>
          <TextInput
            style={styles.input}
            placeholder="contoh@perusahaan.com"
            placeholderTextColor="#94A3B8"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
          />

          <Text style={styles.inputLabel}>Kata Sandi</Text>
          <TextInput
            style={styles.input}
            placeholder="Masukkan kata sandi"
            placeholderTextColor="#94A3B8"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            autoCapitalize="none"
            autoCorrect={false}
            editable={!isLoading}
          />

          <TouchableOpacity
            style={[styles.button, isLoading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>Masuk Ke Akun</Text>
            )}
          </TouchableOpacity>

          {/* Navigasi Ke Register */}
          <TouchableOpacity 
            style={styles.toggleContainer} 
            onPress={() => router.push("/register")}
            disabled={isLoading}
          >
            <Text style={styles.toggleText}>
              Belum punya akun? <Text style={styles.toggleLink}>Daftar sekarang</Text>
            </Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footerText}>© 2026 Dimz. All Rights Reserved.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F6F9" },
  scrollContainer: { flexGrow: 1, justifyContent: "center", padding: 24 },
  logoContainer: { alignItems: "center", marginBottom: 35 },
  logoCircle: { width: 80, height: 80, borderRadius: 40, backgroundColor: "#3B82F6", justifyContent: "center", alignItems: "center", marginBottom: 16 },
  logoIcon: { fontSize: 40 },
  title: { fontSize: 28, fontWeight: "bold", color: "#1E293B" },
  subtitle: { fontSize: 14, color: "#64748B", marginTop: 4, textAlign: "center" },
  formContainer: { backgroundColor: "#FFFFFF", borderRadius: 16, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 8, elevation: 3 },
  inputLabel: { fontSize: 14, fontWeight: "600", color: "#475569", marginBottom: 8 },
  input: { backgroundColor: "#F8FAFC", borderWidth: 1, borderColor: "#E2E8F0", paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, fontSize: 15, color: "#1E293B", marginBottom: 16 },
  button: { backgroundColor: "#3B82F6", paddingVertical: 14, borderRadius: 12, alignItems: "center", justifyContent: "center", marginTop: 10 },
  buttonDisabled: { backgroundColor: "#93C5FD" },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
  toggleContainer: { marginTop: 20, alignItems: "center" },
  toggleText: { fontSize: 14, color: "#64748B" },
  toggleLink: { color: "#3B82F6", fontWeight: "bold" },
  footerText: { textAlign: "center", color: "#94A3B8", fontSize: 12, marginTop: 35 },
});