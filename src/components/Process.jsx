import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProcessSteps } from '../store/apiSlice';

const Process = () => {
  const dispatch = useDispatch();
  const { processSteps, processStepsStatus } = useSelector((state) => state.api);

  useEffect(() => {
    if (processStepsStatus === 'idle') {
      dispatch(fetchProcessSteps());
    }
  }, [processStepsStatus, dispatch]);

  return (
    <section className="py-24 bg-white" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-text-main">How VitalityFlow Works</h2>
        </div>

        {processStepsStatus === 'loading' && (
          <div className="flex justify-center items-center h-32">
            <div className="animate-pulse flex space-x-4">
              <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
              <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
              <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
            </div>
          </div>
        )}

        {processStepsStatus === 'succeeded' && (
          <div className="relative">

            <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-blue-50"></div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
              {processSteps.map((step) => (
                <div key={step.id} className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg shadow-primary/30 border-4 border-white mb-6">
                    {step.id}
                  </div>
                  <h3 className="text-lg font-bold text-text-main mb-2">{step.title}</h3>
                  <p className="text-sm text-text-muted px-4">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Process;
