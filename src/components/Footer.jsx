import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">

          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-1 mb-6">
              <span className="text-2xl font-bold text-primary-dark">VitalityFlow</span>
              <div className="w-2 h-2 rounded-full bg-secondary mt-1"></div>
            </div>
            <p className="text-text-muted text-sm max-w-xs">
              Empowering your health journey through modern data and peaceful design.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6 text-sm tracking-wider uppercase">Resources</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-text-muted hover:text-primary text-sm transition-colors">Health Disclaimer</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary text-sm transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-text-main mb-6 text-sm tracking-wider uppercase">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-text-muted hover:text-primary text-sm transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-text-muted hover:text-primary text-sm transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400 text-xs">
            © 2026 VitalityFlow Health Systems. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
