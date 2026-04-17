import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Student, StudentInput } from '../types/student';

const COLLECTION_NAME = 'students';

const studentsCollection = collection(db, COLLECTION_NAME);

const mapDoc = (snapshot: QueryDocumentSnapshot): Student => {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    name: data.name,
    email: data.email,
    age: data.age,
    course: data.course,
    createdAt: data.createdAt?.toMillis?.() ?? undefined,
    updatedAt: data.updatedAt?.toMillis?.() ?? undefined,
  };
};

export const getAllStudents = async (): Promise<Student[]> => {
  const q = query(studentsCollection, orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(mapDoc);
};

export const getStudentById = async (id: string): Promise<Student | null> => {
  const ref = doc(db, COLLECTION_NAME, id);
  const snapshot = await getDoc(ref);
  if (!snapshot.exists()) {
    return null;
  }
  const data = snapshot.data();
  return {
    id: snapshot.id,
    name: data.name,
    email: data.email,
    age: data.age,
    course: data.course,
    createdAt: data.createdAt?.toMillis?.() ?? undefined,
    updatedAt: data.updatedAt?.toMillis?.() ?? undefined,
  };
};

export const createStudent = async (input: StudentInput): Promise<string> => {
  const ref = await addDoc(studentsCollection, {
    ...input,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateStudent = async (
  id: string,
  input: StudentInput,
): Promise<void> => {
  const ref = doc(db, COLLECTION_NAME, id);
  await updateDoc(ref, {
    ...input,
    updatedAt: serverTimestamp(),
  });
};

export const deleteStudent = async (id: string): Promise<void> => {
  const ref = doc(db, COLLECTION_NAME, id);
  await deleteDoc(ref);
};
