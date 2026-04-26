import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const API_BASE = import.meta.env.VITE_API_NINJAS_BASE_URL;
const API_KEY = import.meta.env.VITE_API_NINJAS_KEY;

// Foods to query based on BMI category
const nutritionQueryForCategory = (category) => {
  if (category === 'Underweight') return 'rice and chicken breast and banana';
  if (category === 'Normal') return 'oatmeal and eggs and salad';
  return 'grilled salmon and broccoli and quinoa'; // Overweight
};

export const fetchExerciseSuggestion = createAsyncThunk(
  'suggestions/fetchExercise',
  async ({ category }, { rejectWithValue }) => {
    try {
      if (!API_BASE || !API_KEY) throw new Error('Exercise API keys are not configured.');

      const res = await fetch(`${API_BASE}/exercises?muscle=biceps`, {
        headers: { 'X-Api-Key': API_KEY },
      });

      if (!res.ok) throw new Error(`Exercise API error: ${res.status}`);

      const data = await res.json();
      const list = Array.isArray(data) ? data : [];

      let filtered = list;
      if (category === 'Overweight') {
        filtered = list.filter((x) => x?.type?.toLowerCase().includes('cardio'));
      } else if (category === 'Underweight') {
        filtered = list.filter((x) => x?.difficulty?.toLowerCase().includes('intermediate'));
      }

      const source = filtered.length ? filtered : list;
      return source.slice(0, 2).map((x) => ({
        name: x?.name || 'Exercise',
        type: x?.type || '',
        difficulty: x?.difficulty || '',
        muscle: x?.muscle || '',
        instructions: x?.instructions || '',
      }));
    } catch (e) {
      return rejectWithValue(e.message || 'Failed to load exercise suggestions.');
    }
  }
);

export const fetchNutritionSuggestion = createAsyncThunk(
  'suggestions/fetchNutrition',
  async ({ category }, { rejectWithValue }) => {
    try {
      if (!API_BASE || !API_KEY) throw new Error('Nutrition API keys are not configured.');

      const query = nutritionQueryForCategory(category);
      const res = await fetch(
        `${API_BASE}/nutrition?query=${encodeURIComponent(query)}`,
        { headers: { 'X-Api-Key': API_KEY } }
      );

      if (!res.ok) throw new Error(`Nutrition API error: ${res.status}`);

      const data = await res.json();
      const list = Array.isArray(data) ? data : [];

      return list.slice(0, 3).map((x) => ({
        name: x?.name || 'Food item',
        calories: x?.calories ?? 0,
        protein_g: x?.protein_g ?? 0,
        carbohydrates_total_g: x?.carbohydrates_total_g ?? 0,
        fat_total_g: x?.fat_total_g ?? 0,
        serving_size_g: x?.serving_size_g ?? 0,
      }));
    } catch (e) {
      return rejectWithValue(e.message || 'Failed to load nutrition suggestions.');
    }
  }
);

const suggestionsSlice = createSlice({
  name: 'suggestions',
  initialState: {
    exercises: [],
    nutrition: [],
    exerciseStatus: 'idle',
    nutritionStatus: 'idle',
    exerciseError: null,
    nutritionError: null,
  },
  reducers: {
    resetSuggestions: (state) => {
      state.exercises = [];
      state.nutrition = [];
      state.exerciseStatus = 'idle';
      state.nutritionStatus = 'idle';
      state.exerciseError = null;
      state.nutritionError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchExerciseSuggestion.pending, (state) => {
        state.exerciseStatus = 'loading';
        state.exerciseError = null;
      })
      .addCase(fetchExerciseSuggestion.fulfilled, (state, action) => {
        state.exerciseStatus = 'succeeded';
        state.exercises = action.payload;
      })
      .addCase(fetchExerciseSuggestion.rejected, (state, action) => {
        state.exerciseStatus = 'failed';
        state.exerciseError = action.payload || 'Something went wrong.';
      })
      .addCase(fetchNutritionSuggestion.pending, (state) => {
        state.nutritionStatus = 'loading';
        state.nutritionError = null;
      })
      .addCase(fetchNutritionSuggestion.fulfilled, (state, action) => {
        state.nutritionStatus = 'succeeded';
        state.nutrition = action.payload;
      })
      .addCase(fetchNutritionSuggestion.rejected, (state, action) => {
        state.nutritionStatus = 'failed';
        state.nutritionError = action.payload || 'Something went wrong.';
      });
  },
});

export const { resetSuggestions } = suggestionsSlice.actions;
export default suggestionsSlice.reducer;
