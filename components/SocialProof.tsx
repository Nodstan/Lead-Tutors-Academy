import React from 'react';
import { Star, Quote } from 'lucide-react';

const SocialProof: React.FC = () => {
  return (
    <section className="py-20 bg-white border-y border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row gap-12 items-center">
          
          {/* Rating Block */}
          <div className="md:w-1/3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-1 mb-2">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <h3 className="text-4xl font-heading font-bold text-slate-900 mb-2">4.9/5</h3>
            <p className="text-slate-600">Average rating based on 500+ verified reviews from parents and students.</p>
          </div>

          {/* Testimonials */}
          <div className="md:w-2/3 grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-2xl relative">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-slate-200" />
              <p className="text-slate-700 italic mb-4 relative z-10">
                "Within two months, my son's math grade went from a C to an A. The tutor was incredibly patient and knew exactly how to explain difficult concepts."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-lta-blue text-white flex items-center justify-center font-bold">JD</div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Jennifer D.</p>
                  <p className="text-slate-500 text-xs">Parent of Grade 10 Student</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl relative hidden md:block">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-slate-200" />
              <p className="text-slate-700 italic mb-4 relative z-10">
                "The flexibility of online sessions saved us so much time. The platform is easy to use and the quality of instruction is top-notch."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-lta-green text-white flex items-center justify-center font-bold">MR</div>
                <div>
                  <p className="font-bold text-slate-900 text-sm">Michael R.</p>
                  <p className="text-slate-500 text-xs">University Student</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SocialProof;
