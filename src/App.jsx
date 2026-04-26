import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BmiCalculator from './components/BmiCalculator';
import Result from './components/Result';
import Features from './components/Features';
import Process from './components/Process';
import CallToAction from './components/CallToAction';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen font-sans selection:bg-primary/20 selection:text-primary-dark">
      <Navbar />
      <main>
        <Hero />
        <BmiCalculator />
        <Result />
        <Features />
        <Process />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

export default App;