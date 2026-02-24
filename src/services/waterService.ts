import { doc, getDoc, setDoc } from 'firebase/firestore';
import { db } from '../config/firebase';
import { WaterEntry } from '../types';

export const getWaterByDate = async (uid: string, date: string): Promise<WaterEntry | null> => {
  const ref = doc(db, 'users', uid, 'water', date);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as WaterEntry) : null;
};

export const addWaterGlass = async (uid: string, date: string, glassAmount: number = 200): Promise<WaterEntry> => {
  const ref = doc(db, 'users', uid, 'water', date);
  const existing = await getWaterByDate(uid, date);
  const now = Date.now();

  const entry: WaterEntry = existing
    ? { ...existing, amount: existing.amount + glassAmount, glasses: [...existing.glasses, now] }
    : { date, amount: glassAmount, glasses: [now] };

  await setDoc(ref, entry);
  return entry;
};

export const removeLastGlass = async (uid: string, date: string, glassAmount: number = 200): Promise<WaterEntry> => {
  const ref = doc(db, 'users', uid, 'water', date);
  const existing = await getWaterByDate(uid, date);
  if (!existing || existing.glasses.length === 0) return { date, amount: 0, glasses: [] };

  const entry: WaterEntry = {
    ...existing,
    amount: Math.max(0, existing.amount - glassAmount),
    glasses: existing.glasses.slice(0, -1),
  };
  await setDoc(ref, entry);
  return entry;
};
