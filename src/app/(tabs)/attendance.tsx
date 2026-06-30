import { useAuth } from "@/hooks/useAuth";
import { db } from "@/services/firebase";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function AttendanceScreen() {
  const { user } = useAuth();

  const [loading, setLoading] = useState(false);
  const [name, setName] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    loadProfile();

    const timer = setInterval(() => {
      setCurrentTime(
        new Date().toLocaleTimeString("id-ID")
      );
    }, 1000);

    return () => clearInterval(timer);
  }, [user]);

  const loadProfile = async () => {
    try {
      if (!user) return;

      const snap = await getDoc(
        doc(db, "users", user.uid)
      );

      if (snap.exists()) {
        setName(snap.data().name);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCheckIn = async () => {
    if (!user) {
      Alert.alert(
        "Error",
        "Silakan login terlebih dahulu"
      );
      return;
    }

    try {
      setLoading(true);

      await addDoc(
        collection(db, "attendance"),
        {
          uid: user.uid,
          email: user.email,
          name: name,
          status: "Hadir",
          checkIn: serverTimestamp(),
          checkOut: null,
        }
      );

      Alert.alert(
        "Berhasil",
        "Check In berhasil"
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Gagal menyimpan Check In"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    if (!user) {
      Alert.alert(
        "Error",
        "Silakan login terlebih dahulu"
      );
      return;
    }

    try {
      setLoading(true);

      const q = query(
        collection(db, "attendance"),
        where("uid", "==", user.uid)
      );

      const snapshot =
        await getDocs(q);

      if (snapshot.empty) {
        Alert.alert(
          "Error",
          "Belum melakukan Check In"
        );
        return;
      }

      const lastDoc =
        snapshot.docs[
          snapshot.docs.length - 1
        ];

      await updateDoc(lastDoc.ref, {
        checkOut: serverTimestamp(),
      });

      Alert.alert(
        "Berhasil",
        "Check Out berhasil"
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        "Error",
        "Gagal menyimpan Check Out"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Absensi Karyawan
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Nama Karyawan
        </Text>

        <Text style={styles.name}>
          {name || "Memuat..."}
        </Text>

        <Text style={styles.email}>
          {user?.email}
        </Text>
      </View>

      <View style={styles.clockCard}>
        <Text style={styles.clock}>
          {currentTime}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.checkInButton}
        onPress={handleCheckIn}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading
            ? "Memproses..."
            : "Check In"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.checkOutButton}
        onPress={handleCheckOut}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading
            ? "Memproses..."
            : "Check Out"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6F9",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 25,
    color: "#1E293B",
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 3,
  },

  label: {
    fontSize: 14,
    color: "#64748B",
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 5,
  },

  email: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 5,
  },

  clockCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    elevation: 3,
  },

  clock: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#2563EB",
  },

  checkInButton: {
    backgroundColor: "#10B981",
    padding: 16,
    borderRadius: 12,
    marginBottom: 15,
  },

  checkOutButton: {
    backgroundColor: "#EF4444",
    padding: 16,
    borderRadius: 12,
  },

  buttonText: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },
});