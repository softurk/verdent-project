import { collection, query, where, getDocs, doc, setDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Meal, MealFood } from '../types';

const getMealsRef = (uid: string) => collection(db, 'users', uid, 'meals');

export const addMeal = async (uid: string, meal: Omit<Meal, 'id'>) => {
  const ref = doc(getMealsRef(uid));
  const newMeal = { ...meal, id: ref.id };
  await setDoc(ref, newMeal);
  return newMeal;
};

export const getMealsByDate = async (uid: string, date: string): Promise<Meal[]> => {
  const q = query(getMealsRef(uid), where('date', '==', date));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as Meal);
};

export const deleteMeal = async (uid: string, mealId: string) => {
  await deleteDoc(doc(getMealsRef(uid), mealId));
};

export const calculateMealTotals = (foods: MealFood[]) => {
  return foods.reduce(
    (acc, f) => ({
      totalCalories: acc.totalCalories + f.calories * f.quantity,
      totalProtein: acc.totalProtein + f.protein * f.quantity,
      totalCarbs: acc.totalCarbs + f.carbs * f.quantity,
      totalFat: acc.totalFat + f.fat * f.quantity,
    }),
    { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0 }
  );
};
