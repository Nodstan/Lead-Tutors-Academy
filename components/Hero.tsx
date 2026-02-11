import React from 'react';
import girlImage from './assets/girl.png';
import Button from './Button';
import { useModal } from '../context/ModalContext';
import { useNavigate } from 'react-router-dom';

const Hero: React.FC = () => {
  const { openModal } = useModal();
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex items-center pt-24 pb-12 lg:pt-32 lg:pb-24 overflow-hidden bg-lta-blue">
      
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        {/* Doodle Pattern Overlay (simulated with CSS radial gradient) */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'radial-gradient(#ffffff 2px, transparent 2px)',
          backgroundSize: '40px 40px'
        }}></div>
        
        {/* Abstract glow shapes */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Copy */}
          <div className="text-white space-y-8">
            <h1 className="text-5xl lg:text-7xl font-heading font-bold leading-tight">
              Learning has <br />
              <span className="inline-block bg-lta-green px-2 text-white transform -rotate-1">no limits.</span> <br />
              Neither does your child.
            </h1>
            
            <div className="space-y-4 text-lg text-white font-medium">
              <div className="flex items-start gap-3">
                <div className="mt-2 w-2 h-2 rounded-full bg-white shrink-0"></div>
                <p>Personalized one-on-one & small-group tutoring</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-2 w-2 h-2 rounded-full bg-white shrink-0"></div>
                <p>Expert tutors matched to your child's needs</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-2 w-2 h-2 rounded-full bg-white shrink-0"></div>
                <p>Strong foundations in Math, English & Science</p>
              </div>
              <div className="flex items-start gap-3">
                <div className="mt-2 w-2 h-2 rounded-full bg-white shrink-0"></div>
                <p>Exam preparation that builds confidence—not stress</p>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xl font-bold mb-2">Book a free session with us, Call:</p>
              <a href="tel:+233985999556" className="text-3xl lg:text-4xl font-heading font-bold hover:text-lta-green transition-colors">
                +233 985-999-556
              </a>
              <p className="mt-2 text-white/80">www.leadtutorsacademy.com</p>
              
              <div className="mt-6 flex flex-col sm:flex-row gap-4">
                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={() => openModal({ source: 'hero_book_now' })}
                  className="shadow-xl shadow-lta-green/20"
                >
                  Book Now
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="border-white text-white hover:bg-white/10"
                  onClick={() => navigate('/tutors')}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="relative w-full max-w-xl mx-auto lg:ml-auto">
             {/* Main Image */}
             <img 
               src={girlImage} 
               alt="Student learning" 
               className="w-full h-auto object-contain"
             />
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Hero;
