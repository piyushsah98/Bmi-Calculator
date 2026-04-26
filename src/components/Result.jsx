import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNutritionSuggestion, fetchExerciseSuggestion, resetSuggestions } from '../store/suggestionsSlice';

const Result = () => {
  const dispatch = useDispatch();
  const { bmi, category, name } = useSelector((state) => state.bmi);
  const { exercises, nutrition, exerciseStatus, nutritionStatus, exerciseError, nutritionError } =
    useSelector((state) => state.suggestions);

  useEffect(() => {
    if (!bmi || !category) {
      dispatch(resetSuggestions());
      return;
    }
    dispatch(fetchExerciseSuggestion({ category }));
    dispatch(fetchNutritionSuggestion({ category }));
  }, [bmi, category, dispatch]);

  if (!bmi || !category) return null;

  return (
    <section className="py-12 bg-blue-50/50" aria-live="polite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-6 md:p-10 border border-blue-50">

          {/* Header */}
          <div className="flex flex-col gap-2 mb-8">
            {name?.trim() && (
              <div className="text-sm font-semibold text-text-muted">
                Hello <span className="text-text-main">{name.trim()}</span>
              </div>
            )}
            <h3 className="text-2xl md:text-3xl font-bold text-text-main">Your Suggestions</h3>
            <p className="text-text-muted">
              Based on your BMI{' '}
              <span className="font-semibold text-text-main">{bmi.toFixed(1)}</span> (
              <span className="font-semibold text-text-main">{category}</span>)
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Exercise Card */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50/40 p-6">
              <h4 className="text-lg font-bold text-text-main mb-4">Exercise you need</h4>
              <div className="space-y-2 text-sm text-text-muted">
                {exerciseStatus === 'loading' && <p>Loading exercise suggestions…</p>}
                {exerciseStatus === 'failed' && <p className="text-red-500">{exerciseError}</p>}
                {exerciseStatus === 'succeeded' && exercises.length === 0 && <p>No exercise suggestions found.</p>}
                {exerciseStatus === 'succeeded' && exercises.map((exercise, idx) => (
                  <div key={idx} className="rounded-xl bg-white/60 border border-gray-100 p-4">
                    <div className="text-base font-semibold text-text-main">{exercise.name}</div>
                    <div className="mt-2 space-y-1">
                      {exercise.muscle && <div><span className="font-semibold text-text-main">Muscle:</span> {exercise.muscle}</div>}
                      {exercise.type && <div><span className="font-semibold text-text-main">Type:</span> {exercise.type}</div>}
                      {exercise.difficulty && <div><span className="font-semibold text-text-main">Difficulty:</span> {exercise.difficulty}</div>}
                      {exercise.instructions && (
                        <div className="pt-2">
                          <div className="font-semibold text-text-main mb-1">How to do it</div>
                          <div className="leading-relaxed">{exercise.instructions}</div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrition Card */}
            <div className="rounded-2xl border border-gray-100 bg-gray-50/40 p-6">
              <h4 className="text-lg font-bold text-text-main mb-4">Nutrition you need</h4>
              <div className="space-y-3 text-sm text-text-muted">
                {nutritionStatus === 'loading' && <p>Loading nutrition suggestions…</p>}
                {nutritionStatus === 'failed' && <p className="text-red-500">{nutritionError}</p>}
                {nutritionStatus === 'succeeded' && nutrition.length === 0 && <p>No nutrition suggestions found.</p>}
                {nutritionStatus === 'succeeded' && nutrition.map((item, idx) => (
                  <div key={idx} className="rounded-xl bg-white/60 border border-gray-100 p-4">
                    <div className="text-base font-semibold text-text-main capitalize">{item.name}</div>
                    <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                      <div><span className="font-semibold text-text-main">Calories:</span> {item.calories} kcal</div>
                      <div><span className="font-semibold text-text-main">Serving:</span> {item.serving_size_g}g</div>
                      <div><span className="font-semibold text-text-main">Protein:</span> {item.protein_g}g</div>
                      <div><span className="font-semibold text-text-main">Carbs:</span> {item.carbohydrates_total_g}g</div>
                      <div><span className="font-semibold text-text-main">Fat:</span> {item.fat_total_g}g</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <div className="mt-8 text-xs text-text-muted">
            These suggestions are informational and not medical advice.
          </div>
        </div>
      </div>
    </section>
  );
};

export default Result;
