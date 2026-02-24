import { collection, doc, setDoc, getDocs, query, orderBy, deleteDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { WeightEntry } from '../types';

const getWeightRef = (uid: string) => collection(db, 'users', uid, 'weight');

export const addWeight = async (uid: string, entry: WeightEntry) => {
  const ref = doc(getWeightRef(uid), entry.date);
  await setDoc(ref, entry);
};

export const getWeightHistory = async (uid: string): Promise<WeightEntry[]> => {
  const q = query(getWeightRef(uid), orderBy('date', 'asc'));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as WeightEntry);
};

export const deleteWeight = async (uid: string, date: string) => {
  await deleteDoc(doc(getWeightRef(uid), date));
};
