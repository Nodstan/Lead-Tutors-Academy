import React from 'react';
import MatchingWizard from './MatchingWizard';

const TutorsHero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-br from-slate-900 via-lta-blue to-slate-900">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        {/* Abstract glow shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-lta-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-lta-green/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Copy */}
          <div className="text-white space-y-8 animate-in slide-in-from-left duration-700">
            <h1 className="text-5xl lg:text-7xl font-heading font-bold leading-tight">
              Expert 1-on-1 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-lta-green to-teal-200">
                Tutors in Toronto
              </span>
            </h1>
            
            <p className="text-xl text-slate-200 max-w-lg leading-relaxed">
              Experience personalized learning plans designed to help you crush your goals. 
              From Grade 1 to University level, we have the perfect match for you.
            </p>

            <div className="flex flex-col gap-4 text-lg text-white/90 font-medium border-l-4 border-lta-green pl-6 py-2">
              <p>"My daughter went from failing to an A in 3 months!"</p>
              <p className="text-sm text-white/60 uppercase tracking-widest font-bold">— Verified Parent Review</p>
            </div>
          </div>

          {/* Right Column: Wizard */}
          <div className="relative w-full max-w-xl mx-auto lg:ml-auto animate-in slide-in-from-right duration-700 delay-200">
             <MatchingWizard />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default TutorsHero;
