import React from 'react';

const CallToAction = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" id="join">
      <div className="max-w-5xl mx-auto bg-primary text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">


        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary opacity-20 rounded-full blur-3xl"></div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] font-bold text-white opacity-[0.02] whitespace-nowrap pointer-events-none">
            Vitality
          </div>
        </div>

        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Ready to Flow with Vitality?
          </h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
            Join thousands of others who have simplified their health journey with our peaceful metrics platform.
          </p>
          <button className="bg-white text-primary hover:bg-gray-50 px-10 py-4 rounded-full text-lg font-bold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
            Join Now
          </button>
          <p className="text-blue-200 text-xs mt-6">
            No credit card required. Start your 14-day free trial.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
