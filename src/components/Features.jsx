import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchFeatures } from '../store/apiSlice';
import * as Icons from 'lucide-react';

const Features = () => {
  const dispatch = useDispatch();
  const { features, featuresStatus } = useSelector((state) => state.api);

  useEffect(() => {
    if (featuresStatus === 'idle') {
      dispatch(fetchFeatures());
    }
  }, [featuresStatus, dispatch]);

  const renderIcon = (iconName) => {
    const IconComponent = Icons[iconName] || Icons.Activity;
    return <IconComponent className="w-6 h-6 text-primary" />;
  };

  return (
    <section className="py-24 bg-background" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-text-main">Powerful Insights, Simplified</h2>
        </div>

        {featuresStatus === 'loading' && (
          <div className="flex justify-center items-center h-48">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        )}

        {featuresStatus === 'succeeded' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 hover:-translate-y-2 transition-transform duration-300 border border-gray-50"
              >
                <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                  {renderIcon(feature.iconName)}
                </div>
                <h3 className="text-xl font-bold text-text-main mb-3">{feature.title}</h3>
                <p className="text-text-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Features;
