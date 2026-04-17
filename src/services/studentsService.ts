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
  where,
  type QueryDocumentSnapshot,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import type { Student, StudentInput } from '../types/student';
import { DuplicateStudentError } from './errors';

const COLLECTION_NAME = 'students';

const studentsCollection = collection(db, COLLECTION_NAME);

const normalizeKey = (value: string): string =>
  value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');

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

const findDuplicate = async (
  input: StudentInput,
  excludeId?: string,
): Promise<Student | null> => {
  const nameKey = normalizeKey(input.name);
  const courseKey = normalizeKey(input.course);

  const duplicateQuery = query(
    studentsCollection,
    where('nameKey', '==', nameKey),
    where('courseKey', '==', courseKey),
  );

  const snapshot = await getDocs(duplicateQuery);
  const match = snapshot.docs.find((document) => document.id !== excludeId);
  return match ? mapDoc(match) : null;
};

export const getAllStudents = async (): Promise<Student[]> => {
  const q = query(studentsCollection, orderBy('createdAt', 'desc'));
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
  const duplicate = await findDuplicate(input);
  if (duplicate) {
    throw new DuplicateStudentError();
  }

  const ref = await addDoc(studentsCollection, {
    ...input,
    nameKey: normalizeKey(input.name),
    courseKey: normalizeKey(input.course),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateStudent = async (
  id: string,
  input: StudentInput,
): Promise<void> => {
  const duplicate = await findDuplicate(input, id);
  if (duplicate) {
    throw new DuplicateStudentError();
  }

  const ref = doc(db, COLLECTION_NAME, id);
  await updateDoc(ref, {
    ...input,
    nameKey: normalizeKey(input.name),
    courseKey: normalizeKey(input.course),
    updatedAt: serverTimestamp(),
  });
};

export const deleteStudent = async (id: string): Promise<void> => {
  const ref = doc(db, COLLECTION_NAME, id);
  await deleteDoc(ref);
};
