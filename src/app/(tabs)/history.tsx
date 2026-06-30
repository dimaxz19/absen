import { useAuth } from "@/hooks/useAuth";
import { db } from "@/services/firebase";
import {
  collection,
  onSnapshot,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function HistoryScreen() {
  const { user } = useAuth();

  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "attendance"),
      where("uid", "==", user.uid),
      orderBy("checkIn", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setHistory(data);
        setLoading(false);
      },
      (error) => {
        console.log("History Error:", error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const formatDate = (timestamp: any) => {
    if (!timestamp) return "-";

    return timestamp
      .toDate()
      .toLocaleDateString("id-ID");
  };

  const formatTime = (timestamp: any) => {
    if (!timestamp) return "-";

    return timestamp
      .toDate()
      .toLocaleTimeString("id-ID");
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
      <Text style={styles.title}>
        Riwayat Absensi
      </Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Belum ada data absensi
          </Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>
              {item.name}
            </Text>

            <Text style={styles.date}>
              📅 {formatDate(item.checkIn)}
            </Text>

            <Text style={styles.info}>
              ⏰ Check In :
              {" "}
              {formatTime(item.checkIn)}
            </Text>

            <Text style={styles.info}>
              🏁 Check Out :
              {" "}
              {formatTime(item.checkOut)}
            </Text>

            <View style={styles.statusContainer}>
              <Text style={styles.status}>
                {item.status}
              </Text>
            </View>
          </View>
        )}
      />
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
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1E293B",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 15,
    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 8,
  },

  date: {
    color: "#475569",
    marginBottom: 8,
  },

  info: {
    color: "#334155",
    marginBottom: 4,
  },

  statusContainer: {
    marginTop: 10,
    alignSelf: "flex-start",
    backgroundColor: "#DCFCE7",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  status: {
    color: "#166534",
    fontWeight: "600",
  },

  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#64748B",
  },
});