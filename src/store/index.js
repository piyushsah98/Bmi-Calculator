import { configureStore } from '@reduxjs/toolkit';
import apiReducer from './apiSlice';
import bmiReducer from './bmiSlice';
import suggestionsReducer from './suggestionsSlice';

export const store = configureStore({
  reducer: {
    api: apiReducer,
    bmi: bmiReducer,
    suggestions: suggestionsReducer,
  },
});
