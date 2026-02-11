import React, { useState } from 'react';
import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Services from '../components/Services';
import Methodology from '../components/Methodology';
import Button from '../components/Button';
import { ArrowRight, Phone } from 'lucide-react';
import { useModal } from '../context/ModalContext';
import { RESOURCES } from '../constants';

const HomePage: React.FC = () => {
  const { openModal } = useModal();
  const [showPhone, setShowPhone] = useState(false);

  return (
    <div className="animate-in fade-in duration-500">
      <Hero />
      <TrustBar />
      <Services />
      <Methodology />
      
      {/* Resource Library Section */}
      <section id="resources" className="py-20 bg-lta-neutral-100 border-t border-lta-neutral-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-lta-charcoal mb-4">
                The Resource Library
              </h2>
              <p className="text-lta-neutral-600 max-w-xl">
                Curated guides, practice exams, and strategic insights to help you stay ahead of the curve.
              </p>
            </div>
            <Button 
              variant="ghost" 
              className="hidden md:flex items-center gap-2 group"
              onClick={() => openModal({ source: 'resources_header' })}
            >
              View All Resources <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {RESOURCES.map((resource, idx) => (
              <div key={idx} className="group cursor-pointer bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-lta-neutral-200">
                <div className="overflow-hidden h-48">
                  <img 
                    src={resource.imageUrl} 
                    alt={resource.title} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold uppercase text-lta-blue tracking-wider">{resource.category}</span>
                    <span className="text-xs text-lta-neutral-400">{resource.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-lta-charcoal mb-3 group-hover:text-lta-deepBlue transition-colors">
                    {resource.title}
                  </h3>
                  <div className="flex items-center text-lta-midBlue text-sm font-medium mt-4 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Read Now <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
           <div className="mt-8 md:hidden text-center">
             <Button variant="ghost" onClick={() => openModal({ source: 'resources_mobile' })}>View All Resources</Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-gradient-to-br from-lta-deepBlue to-lta-neutral-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Ready to Master Your Future?</h2>
          <p className="text-xl text-lta-neutral-200 mb-10 max-w-2xl mx-auto">
            Join thousands of students who have transformed their academic trajectory with LTA.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              size="lg" 
              className="rounded-full shadow-xl shadow-lta-green/20 flex items-center gap-2 min-w-[280px] justify-center transition-all duration-300"
              onClick={() => setShowPhone(!showPhone)}
            >
              <Phone className="w-5 h-5" />
              {showPhone ? (
                <span className="font-heading font-bold tracking-wider text-lg">+233 985-999-556</span>
              ) : (
                <>
                  Prefer to talk? Call us
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10"
              onClick={() => openModal({ source: 'cta_bottom_advisor' })}
            >
              Talk to an Advisor
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
