import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  orderBy,
  updateDoc,
  doc,
  arrayUnion
} from "firebase/firestore";

import { app } from "./config.js";

const db = getFirestore(app);


// 1️⃣ CREATE LEARNING REQUEST
export const createRequest = async (topic, category, duration, mode, userId) => {
  const newRequest = await addDoc(collection(db, "requests"), {
    topic,
    category,
    duration,
    mode,
    postedBy: userId,
    status: "open",
    offeredBy: [],
    createdAt: new Date()
  });

  return newRequest.id;
};


// 2️⃣ GET ALL OPEN REQUESTS
export const getOpenRequests = async () => {
  const q = query(
    collection(db, "requests"),
    where("status", "==", "open"),
    orderBy("createdAt", "desc")
  );

  const snapshot = await getDocs(q);

  const requests = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));

  return requests;
};


// 3️⃣ OFFER TO TEACH
export const offerToTeach = async (requestId, teacherId) => {
  const requestRef = doc(db, "requests", requestId);

  await updateDoc(requestRef, {
    offeredBy: arrayUnion(teacherId)
  });
};


// 4️⃣ ACCEPT TEACHER
export const acceptTeacher = async (requestId, teacherId) => {
  const requestRef = doc(db, "requests", requestId);

  // Update request status
  await updateDoc(requestRef, {
    status: "matched"
  });

  // Create session
  await addDoc(collection(db, "sessions"), {
    requestId,
    teacher: teacherId,
    status: "upcoming",
    createdAt: new Date()
  });
};
