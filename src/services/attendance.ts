import {
    addDoc,
    collection,
    getDocs,
    query,
    where,
} from "firebase/firestore";

import { db } from "./firebase";

export const checkIn = async (
  userId: string,
  email: string
) => {
  return await addDoc(
    collection(db, "attendance"),
    {
      userId,
      email,
      date: new Date().toISOString(),
      checkIn: new Date().toLocaleTimeString(),
      status: "Hadir",
    }
  );
};

export const getAttendance = async (
  userId: string
) => {
  const q = query(
    collection(db, "attendance"),
    where("userId", "==", userId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};