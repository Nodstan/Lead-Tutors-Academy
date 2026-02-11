import React from 'react';
import { TRUST_STATS } from '../constants';

const TrustBar: React.FC = () => {
  return (
    <div className="bg-white border-b border-lta-neutral-200 relative z-20 shadow-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-16 lg:gap-24">
          
          {/* As Seen On Label */}
          <div className="text-sm font-semibold text-lta-neutral-400 uppercase tracking-widest text-center md:text-left">
            Trusted By Families From
          </div>

          {/* Logos (Text representation for now, normally SVGs) */}
          <div className="flex flex-wrap justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             {['Harvard', 'Stanford', 'MIT', 'Yale'].map(uni => (
               <span key={uni} className="text-xl font-heading font-bold text-lta-neutral-800">{uni}</span>
             ))}
          </div>
          
          <div className="hidden md:block h-10 w-px bg-lta-neutral-200"></div>

          {/* Stats */}
          <div className="flex gap-8 md:gap-12">
            {TRUST_STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-heading font-bold text-lta-deepBlue">{stat.value}</div>
                <div className="text-xs text-lta-neutral-600 font-medium uppercase tracking-wide mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default TrustBar;