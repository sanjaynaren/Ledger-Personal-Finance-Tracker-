import { create } from "zustand";
import { getCategories } from "../api/categories";

export const useCategoryStore = create((set) => ({
  categories: [],
  loading: false,

  fetchCategories: async () => {
    set({ loading: true });
    try {
      const categories = await getCategories();
      set({ categories, loading: false });
    } catch (err) {
      set({ loading: false });
      throw err;
    }
  },
}));
