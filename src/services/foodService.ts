import { searchFoods as localSearch, FOODS_DB } from '../data/foods';
import { Food } from '../types';

export const searchFoods = (query: string): Food[] => {
  return localSearch(query);
};

export const getAllFoods = (): Food[] => {
  return FOODS_DB;
};

export const getFoodById = (id: string): Food | undefined => {
  return FOODS_DB.find((f) => f.id === id);
};
