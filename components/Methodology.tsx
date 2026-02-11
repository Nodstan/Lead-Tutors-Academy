import React, { useState, useEffect } from 'react';
import { Target, Brain, TrendingUp } from 'lucide-react';
import leadImage from './assets/Lead.png';
import leadImage2 from './assets/Lead2.png';
import leadImage3 from './assets/Lead3.png';

const IMAGES = [leadImage, leadImage2, leadImage3];

const Methodology: React.FC = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % IMAGES.length);
    }, 3000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="methodology" className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visuals */}
          <div className="relative">
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-lta-blue/5 rounded-full blur-3xl"></div>
            
            {/* Image Slider */}
            <div className="relative z-10 w-full h-[650px] flex items-center justify-center">
              {IMAGES.map((img, index) => (
                <img 
                  key={index}
                  src={img} 
                  alt={`Mentor teaching student ${index + 1}`} 
                  className={`absolute top-0 left-0 w-full h-full object-contain rounded-[2.5rem] shadow-2xl transition-opacity duration-1000 ${
                    index === currentImageIndex ? 'opacity-100 z-10' : 'opacity-0 z-0'
                  }`}
                />
              ))}
            </div>
            
            {/* Floating Card */}
            <div className="absolute bottom-12 -left-8 md:-left-12 z-20 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 max-w-xs animate-bounce-slow">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-lta-green/20 p-2 rounded-lg text-lta-green">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-lta-neutral-600 uppercase font-semibold">Average Improvement</div>
                  <div className="text-xl font-heading font-bold text-lta-charcoal">2.5 Letter Grades</div>
                </div>
              </div>
              <div className="h-2 bg-lta-neutral-200 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-gradient-to-r from-lta-green via-lta-midBlue to-lta-deepBlue"></div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl font-heading font-bold text-lta-charcoal mb-6">
                The Mastery-Driven Methodology
              </h2>
              <p className="text-lg text-lta-neutral-600 leading-relaxed">
                Generic tutoring applies a bandage. LTA applies a cure. Our proprietary methodology focuses on identifying root-cause knowledge gaps and rebuilding the student's academic foundation brick by brick.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-lta-deepBlue/5 flex items-center justify-center text-lta-deepBlue font-heading font-bold text-xl border border-lta-deepBlue/10">1</div>
                <div>
                  <h4 className="text-xl font-bold text-lta-charcoal mb-2">Diagnostic Precision</h4>
                  <p className="text-lta-neutral-600">We don't guess. We use advanced diagnostics to pinpoint exactly where mastery broke down.</p>
                </div>
              </div>
              
              <div className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-lta-deepBlue/5 flex items-center justify-center text-lta-deepBlue font-heading font-bold text-xl border border-lta-deepBlue/10">2</div>
                <div>
                  <h4 className="text-xl font-bold text-lta-charcoal mb-2">Matched Mentorship</h4>
                  <p className="text-lta-neutral-600">We match students not just on subject matter, but on learning style, personality, and aspirational goals.</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-lta-deepBlue/5 flex items-center justify-center text-lta-deepBlue font-heading font-bold text-xl border border-lta-deepBlue/10">3</div>
                <div>
                  <h4 className="text-xl font-bold text-lta-charcoal mb-2">Iterative Growth</h4>
                  <p className="text-lta-neutral-600">Continuous feedback loops ensure that retained knowledge transforms into applied wisdom.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Methodology;