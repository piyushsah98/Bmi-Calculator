import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  unit: 'metric', 
  name: '',
  height: '',
  weight: '',
  bmi: null,
  category: ''
};

const determineCategory = (bmi) => {
  if (!bmi) return '';
  if (bmi < 18.5) return 'Underweight';
  if (bmi >= 18.5 && bmi < 25) return 'Normal';
  return 'Overweight';
};

const bmiSlice = createSlice({
  name: 'bmi',
  initialState,
  reducers: {
    setUnit: (state, action) => {
      state.unit = action.payload;
      
      state.height = '';
      state.weight = '';
      state.bmi = null;
      state.category = '';
    },
    setName: (state, action) => {
      state.name = action.payload;
    },
    setHeight: (state, action) => {
      state.height = action.payload;
    },
    setWeight: (state, action) => {
      state.weight = action.payload;
    },
    calculateBmi: (state) => {
      const h = parseFloat(state.height);
      const w = parseFloat(state.weight);

      if (h > 0 && w > 0) {
        if (state.unit === 'metric') {
          // Height in cm, weight in kg
          // BMI = kg / (m * m)
          const heightInMeters = h / 100;
          state.bmi = w / (heightInMeters * heightInMeters);
        } else {
          // Height in inches, weight in lbs
          // BMI = 703 * (lbs / (in * in))
          state.bmi = 703 * (w / (h * h));
        }
        state.category = determineCategory(state.bmi);
      } else {
        state.bmi = null;
        state.category = '';
      }
    }
  }
});

export const { setUnit, setName, setHeight, setWeight, calculateBmi } = bmiSlice.actions;

export default bmiSlice.reducer;
