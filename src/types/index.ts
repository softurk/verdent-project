export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  portion: string;
  category: string;
}

export interface MealFood extends Food {
  quantity: number;
}

export interface Meal {
  id: string;
  date: string;
  mealType: 'kahvalti' | 'ogle' | 'aksam' | 'atistirma';
  foods: MealFood[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export interface WaterEntry {
  date: string;
  amount: number;
  glasses: number[];
}

export interface WeightEntry {
  date: string;
  value: number;
  note?: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  height?: number;
  targetCalories: number;
  targetWater: number;
  targetWeight?: number;
  createdAt: string;
}

export const MEAL_TYPE_LABELS: Record<Meal['mealType'], string> = {
  kahvalti: 'Kahvaltı',
  ogle: 'Öğle Yemeği',
  aksam: 'Akşam Yemeği',
  atistirma: 'Atıştırmalık',
};
