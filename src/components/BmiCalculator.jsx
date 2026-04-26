import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setUnit, setName, setHeight, setWeight, calculateBmi } from '../store/bmiSlice';

const BmiCalculator = () => {
  const dispatch = useDispatch();
  const { unit, name, height, weight, bmi, category } = useSelector((state) => state.bmi);

  const handleCalculate = (e) => {
    e.preventDefault();
    dispatch(calculateBmi());
  };

  // Determine colors based on category
  const getCategoryColor = () => {
    if (!category) return 'text-gray-300';
    if (category === 'Underweight') return 'text-blue-400';
    if (category === 'Normal') return 'text-green-500';
    return 'text-red-500';
  };

  const getStrokeColor = () => {
    if (!category) return '#e2e8f0';
    if (category === 'Underweight') return '#60a5fa';
    if (category === 'Normal') return '#22c55e';
    return '#ef4444';
  };

  return (
    <section className="py-20 bg-blue-50/50" id="bmi">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-text-main mb-4">BMI Calculator</h2>
          <p className="text-text-muted max-w-2xl mx-auto">
            Measure your Body Mass Index with our non-judgmental, serene metric tool.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl shadow-blue-900/5 p-6 md:p-10 border border-blue-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">


            <div>
              <div className="flex p-1 bg-blue-50 rounded-xl mb-8">
                <button
                  onClick={() => dispatch(setUnit('metric'))}
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${unit === 'metric'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-text-muted hover:text-primary-light'
                    }`}
                >
                  Metric
                </button>
                <button
                  onClick={() => dispatch(setUnit('imperial'))}
                  className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${unit === 'imperial'
                      ? 'bg-white text-primary shadow-sm'
                      : 'text-text-muted hover:text-primary-light'
                    }`}
                >
                  Imperial
                </button>
              </div>

              <form onSubmit={handleCalculate} className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => dispatch(setName(e.target.value))}
                    placeholder="e.g. Akash"
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-text-main"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                    Height ({unit === 'metric' ? 'cm' : 'in'})
                  </label>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => dispatch(setHeight(e.target.value))}
                    placeholder={`e.g. ${unit === 'metric' ? '175' : '68'}`}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-text-main"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                    Weight ({unit === 'metric' ? 'kg' : 'lbs'})
                  </label>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => dispatch(setWeight(e.target.value))}
                    placeholder={`e.g. ${unit === 'metric' ? '70' : '150'}`}
                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-text-main"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary-dark text-white font-semibold py-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg mt-4"
                >
                  Calculate BMI
                </button>
              </form>
            </div>


            <div className="bg-gray-50/50 rounded-2xl p-8 flex flex-col items-center justify-center min-h-[300px]">

              <div className="relative w-48 h-48 mb-8">

                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset="60"
                    className="opacity-50 transform rotate-[45deg] origin-center"
                  />

                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke={getStrokeColor()}
                    strokeWidth="8"
                    strokeDasharray="283"
                    strokeDashoffset={bmi ? 283 - (283 * 0.75) : 283}
                    className="transform rotate-[45deg] origin-center transition-all duration-1000 ease-out"
                    strokeLinecap="round"
                  />
                </svg>


                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-4xl font-extrabold ${bmi ? 'text-primary-dark' : 'text-gray-300'}`}>
                    {bmi ? bmi.toFixed(1) : '0.0'}
                  </span>
                  <span className={`text-sm font-medium mt-1 ${getCategoryColor()}`}>
                    {category || 'Awaiting'}
                  </span>
                </div>
              </div>


              <div className="w-full max-w-xs">
                <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">
                  <span>Underweight</span>
                  <span>Healthy</span>
                  <span>Overweight</span>
                </div>
                <div className="h-2 w-full flex rounded-full overflow-hidden">
                  <div className="h-full bg-blue-400 w-1/3 border-r-2 border-white"></div>
                  <div className="h-full bg-green-500 w-1/3 border-r-2 border-white"></div>
                  <div className="h-full bg-red-400 w-1/3"></div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BmiCalculator;
