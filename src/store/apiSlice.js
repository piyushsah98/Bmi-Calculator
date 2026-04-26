import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

//API Data
const mockFeatures = [
  {
    id: 1,
    title: "Smart Tracking",
    description: "Effortlessly log your daily vitals with our intelligent interface that learns your patterns.",
    iconName: "Activity" 
  },
  {
    id: 2,
    title: "Data Insights",
    description: "Transform raw numbers into meaningful visual stories about your health progression.",
    iconName: "LineChart"
  },
  {
    id: 3,
    title: "Personalized Plans",
    description: "Receive tailored advice based on your unique body metrics and health goals.",
    iconName: "UserCog"
  }
];

const mockProcessSteps = [
  {
    id: 1,
    title: "Measure",
    description: "Input your basic vitals and health metrics."
  },
  {
    id: 2,
    title: "Analyze",
    description: "Our algorithms process your unique profile."
  },
  {
    id: 3,
    title: "Act",
    description: "Follow personalized, actionable health tips."
  },
  {
    id: 4,
    title: "Improve",
    description: "Watch your wellness score rise over time."
  }
];


export const fetchFeatures = createAsyncThunk(
  'api/fetchFeatures',
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockFeatures);
      }, 600); 
    });
  }
);

export const fetchProcessSteps = createAsyncThunk(
  'api/fetchProcessSteps',
  async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockProcessSteps);
      }, 800); 
    });
  }
);

const apiSlice = createSlice({
  name: 'api',
  initialState: {
    features: [],
    featuresStatus: 'idle', 
    processSteps: [],
    processStepsStatus: 'idle',
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchFeatures.pending, (state) => {
        state.featuresStatus = 'loading';
      })
      .addCase(fetchFeatures.fulfilled, (state, action) => {
        state.featuresStatus = 'succeeded';
        state.features = action.payload;
      })
      .addCase(fetchProcessSteps.pending, (state) => {
        state.processStepsStatus = 'loading';
      })
      .addCase(fetchProcessSteps.fulfilled, (state, action) => {
        state.processStepsStatus = 'succeeded';
        state.processSteps = action.payload;
      });
  }
});

export default apiSlice.reducer;
