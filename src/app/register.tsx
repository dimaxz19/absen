import { auth, db } from "@/services/firebase";
import { router } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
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

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");
  const [isLoading, setIsLoading] =
    useState(false);

  const handleRegister = async () => {
    if (
      !name ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      Alert.alert(
        "Input Kosong",
        "Silakan isi semua data."
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert(
        "Password Berbeda",
        "Konfirmasi password tidak cocok."
      );
      return;
    }

    setIsLoading(true);

    try {
      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

      await setDoc(
        doc(
          db,
          "users",
          userCredential.user.uid
        ),
        {
          uid: userCredential.user.uid,
          name: name,
          email: email,
          createdAt: new Date(),
        }
      );

      Alert.alert(
        "Berhasil",
        "Akun berhasil dibuat",
        [
          {
            text: "Login",
            onPress: () =>
              router.replace("/login"),
          },
        ]
      );
    } catch (error: any) {
      let message = "Terjadi kesalahan";

      if (
        error.code ===
        "auth/email-already-in-use"
      ) {
        message = "Email sudah terdaftar";
      } else if (
        error.code ===
        "auth/weak-password"
      ) {
        message =
          "Password minimal 6 karakter";
      } else if (
        error.code ===
        "auth/invalid-email"
      ) {
        message =
          "Format email tidak valid";
      }

      Alert.alert(
        "Pendaftaran Gagal",
        message
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : "height"
      }
      style={styles.container}
    >
      <ScrollView
        contentContainerStyle={
          styles.scrollContainer
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.logoContainer}>
          <View
            style={styles.logoCircle}
          >
            <Text style={styles.logoIcon}>
              📝
            </Text>
          </View>

          <Text style={styles.title}>
            Daftar Akun
          </Text>

          <Text style={styles.subtitle}>
            Buat akun absensi baru
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.inputLabel}>
            Nama Lengkap
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan nama lengkap"
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.inputLabel}>
            Email
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.inputLabel}>
            Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Masukkan password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />

          <Text style={styles.inputLabel}>
            Konfirmasi Password
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Ulangi password"
            secureTextEntry
            value={confirmPassword}
            onChangeText={
              setConfirmPassword
            }
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handleRegister}
            disabled={isLoading}
          >
            {isLoading ? (
              <ActivityIndicator
                color="#fff"
              />
            ) : (
              <Text
                style={
                  styles.buttonText
                }
              >
                Daftar
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={
              styles.toggleContainer
            }
            onPress={() =>
              router.back()
            }
          >
            <Text
              style={styles.toggleText}
            >
              Sudah punya akun?{" "}
              <Text
                style={
                  styles.toggleLink
                }
              >
                Login
              </Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 30,
  },

  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#10B981",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  logoIcon: {
    fontSize: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E293B",
  },

  subtitle: {
    color: "#64748B",
    marginTop: 5,
  },

  formContainer: {
    backgroundColor: "#FFF",
    padding: 24,
    borderRadius: 16,
    elevation: 3,
  },

  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 8,
    color: "#475569",
  },

  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    backgroundColor: "#F8FAFC",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
  },

  button: {
    backgroundColor: "#10B981",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  toggleContainer: {
    marginTop: 20,
    alignItems: "center",
  },

  toggleText: {
    color: "#64748B",
  },

  toggleLink: {
    color: "#10B981",
    fontWeight: "bold",
  },
});