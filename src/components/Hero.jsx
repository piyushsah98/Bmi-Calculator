import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden" id="home">

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[20%] right-[10%] w-[70%] h-[70%] rounded-full bg-blue-100/40 blur-3xl opacity-60"></div>
        <div className="absolute top-[20%] left-[10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

          <div className="max-w-2xl mx-auto lg:mx-0 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-semibold uppercase tracking-wider mb-8 shadow-sm">
              <Sparkles className="w-4 h-4 text-secondary" />
              Wellness Redefined
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-text-main tracking-tight leading-[1.1] mb-6">
              Transform Your <br className="hidden lg:block" />
              <span className="text-primary-light">Health Journey</span> <br className="hidden lg:block" />
              With Serenity
            </h1>

            <p className="text-lg text-text-muted mb-10 max-w-lg mx-auto lg:mx-0 leading-relaxed">
              Empowering you to understand your body metrics with professional accuracy and a minimalist approach that puts your well-being first.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white px-8 py-4 rounded-full text-base font-medium transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1">
                Start Today
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-text-main border border-gray-200 px-8 py-4 rounded-full text-base font-medium transition-all duration-300 shadow-sm hover:shadow-md">
                View Features
              </button>
            </div>
          </div>


          <div className="relative mx-auto w-full max-w-lg lg:max-w-none mt-10 lg:mt-0">
            <div className="absolute inset-0 bg-linear-to-r from-[#d0c8bf] to-[#387381] rounded-[3rem] shadow-2xl shadow-blue-900/5 rotate-3 scale-105 transform origin-bottom-right transition-transform duration-700 hover:rotate-6"></div>

            <div className="relative bg-white rounded-[2.5rem] shadow-xl border border-gray-50 flex flex-col items-center justify-center aspect-4/3 overflow-hidden group">
              <img className='h-full w-fit' src="/main_image.png" alt="" />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
