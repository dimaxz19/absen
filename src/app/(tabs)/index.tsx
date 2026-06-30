import { useAuth } from "@/hooks/useAuth";
import { db } from "@/services/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function DashboardScreen() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  const today = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    loadProfile();
  }, [user]);

  const loadProfile = async () => {
    try {
      if (!user) return;

      const docRef = doc(db, "users", user.uid);
      const snap = await getDoc(docRef);

      if (snap.exists()) {
        setName(snap.data().name);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <Text style={styles.title}>
          Dashboard
        </Text>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeText}>
            Selamat Datang 👋
          </Text>

          <Text style={styles.name}>
            {name || "Karyawan"}
          </Text>

          <Text style={styles.email}>
            {user?.email}
          </Text>
        </View>

        <View style={styles.clockCard}>
          <Text style={styles.clock}>
            {currentTime}
          </Text>

          <Text style={styles.date}>
            {today}
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Status Hari Ini
          </Text>

          <Text style={styles.infoValue}>
            Siap Melakukan Absensi
          </Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Akun Login
          </Text>

          <Text style={styles.infoValue}>
            {user?.email}
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    padding: 20,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1E293B",
  },

  welcomeCard: {
    backgroundColor: "#2563EB",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  welcomeText: {
    color: "#E0E7FF",
    fontSize: 16,
  },

  name: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: 5,
  },

  email: {
    color: "#DBEAFE",
    marginTop: 5,
  },

  clockCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
  },

  clock: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#2563EB",
  },

  date: {
    marginTop: 8,
    color: "#64748B",
  },

  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },

  infoTitle: {
    color: "#64748B",
    marginBottom: 5,
  },

  infoValue: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1E293B",
  },
});