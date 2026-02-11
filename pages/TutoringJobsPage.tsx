import React, { useState } from 'react';
import { DollarSign, Calendar, Heart, CheckCircle, ChevronDown, ChevronUp, Laptop, GraduationCap, School } from 'lucide-react';
import Button from '../components/Button';
import { useModal } from '../context/ModalContext';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-lta-neutral-200 last:border-0">
      <button 
        className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-bold text-lta-charcoal group-hover:text-lta-blue transition-colors">
          {question}
        </span>
        {isOpen ? (
          <ChevronUp className="w-5 h-5 text-lta-blue" />
        ) : (
          <ChevronDown className="w-5 h-5 text-lta-neutral-400 group-hover:text-lta-blue" />
        )}
      </button>
      <div 
        className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100 mb-6' : 'max-h-0 opacity-0'}`}
      >
        <p className="text-lta-neutral-600 leading-relaxed">
          {answer}
        </p>
      </div>
    </div>
  );
};

const TutoringJobsPage: React.FC = () => {
  const { openModal } = useModal();

  const handleStartEarning = () => {
    // In a real app, this might go to a specific signup form or section
    openModal({ source: 'tutoring_jobs_cta' });
  };

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 1. Hero Recruitment Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <div className="space-y-6">
              <div className="inline-block px-3 py-1 bg-lta-blue/10 text-lta-blue rounded-full text-sm font-bold tracking-wide uppercase mb-2">
                Join Our Team
              </div>
              <h1 className="text-5xl lg:text-7xl font-heading font-bold leading-tight text-lta-charcoal">
                Get Paid to Transform How <span className="text-lta-blue">People Learn.</span>
              </h1>
              <p className="text-xl text-lta-neutral-600 max-w-lg leading-relaxed">
                Online tutoring opportunities across all subjects and grade levels. Join a community of elite educators.
              </p>
              <div className="pt-4">
                <Button 
                  size="lg" 
                  className="bg-lta-blue hover:bg-lta-deepBlue shadow-xl shadow-lta-blue/20 text-white min-w-[200px]"
                  onClick={handleStartEarning}
                >
                  Start Earning
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] bg-lta-neutral-100 rounded-3xl overflow-hidden shadow-2xl relative z-10">
                {/* Placeholder Image */}
                 <div className="w-full h-full flex items-center justify-center bg-lta-neutral-200 text-lta-neutral-400 flex-col gap-4">
                    <Laptop className="w-16 h-16 text-lta-neutral-300" />
                    <span className="text-lg font-medium">Tutor interacting with student</span>
                 </div>
              </div>
              {/* Decorative Blobs */}
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-lta-green/10 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-lta-blue/10 rounded-full blur-3xl -z-10"></div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. The 'Why Tutor With Us' Grid */}
      <section className="py-20 bg-lta-neutral-50 border-y border-lta-neutral-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-lta-charcoal mb-4">
              Why Tutor With Us?
            </h2>
            <p className="text-lta-neutral-600">
              We handle the logistics so you can focus on what you do best: teaching.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Income */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-lta-neutral-100 group">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 text-green-600 group-hover:scale-110 transition-transform">
                <DollarSign className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-lta-charcoal mb-3">Earn Extra Money</h3>
              <p className="text-lta-neutral-600 leading-relaxed">
                Competitive rates with opportunities for bonuses. Turn your knowledge into a reliable income stream with flexible earnings.
              </p>
            </div>

            {/* Freedom */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-lta-neutral-100 group">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 text-lta-blue group-hover:scale-110 transition-transform">
                <Calendar className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-lta-charcoal mb-3">Tutor on Your Terms</h3>
              <p className="text-lta-neutral-600 leading-relaxed">
                Set your own schedule and work from anywhere. Whether you have 5 hours or 50, you control your calendar.
              </p>
            </div>

            {/* Impact */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-lta-neutral-100 group">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6 text-purple-600 group-hover:scale-110 transition-transform">
                <Heart className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-lta-charcoal mb-3">Make a Lasting Impact</h3>
              <p className="text-lta-neutral-600 leading-relaxed">
                Experience the emotional reward of student success. Help students overcome challenges and build lifelong confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. 'How It Works' Steps */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-lta-charcoal mb-4">
              How It Works
            </h2>
          </div>

          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-lta-neutral-100 -translate-y-1/2 z-0"></div>

            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { 
                  step: '01', 
                  title: 'Apply', 
                  desc: '30-minute application & video interview.',
                  icon: <Laptop className="w-6 h-6" />
                },
                { 
                  step: '02', 
                  title: 'Match', 
                  desc: 'Get paired with students based on your expertise.',
                  icon: <CheckCircle className="w-6 h-6" />
                },
                { 
                  step: '03', 
                  title: 'Tutor', 
                  desc: 'Teach using our interactive online classroom.',
                  icon: <GraduationCap className="w-6 h-6" />
                },
                { 
                  step: '04', 
                  title: 'Earn', 
                  desc: 'Receive reliable payments twice per week.',
                  icon: <DollarSign className="w-6 h-6" />
                }
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-6 text-center md:text-left">
                  <div className="w-12 h-12 bg-lta-charcoal text-white rounded-full flex items-center justify-center font-bold mb-6 mx-auto md:mx-0 shadow-lg relative">
                    {item.icon}
                    <div className="absolute -top-2 -right-2 bg-lta-green text-lta-charcoal text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-lta-charcoal mb-2">{item.title}</h3>
                  <p className="text-lta-neutral-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Stats & Authority Bar */}
      <section className="py-20 bg-lta-charcoal text-white relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-3 gap-12 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="p-4">
              <div className="text-5xl lg:text-6xl font-heading font-bold text-lta-blue mb-2">500+</div>
              <div className="text-lg font-medium text-white/80 uppercase tracking-widest">Schools Served</div>
            </div>
            <div className="p-4">
              <div className="text-5xl lg:text-6xl font-heading font-bold text-lta-blue mb-2">100k+</div>
              <div className="text-lg font-medium text-white/80 uppercase tracking-widest">Hours Taught</div>
            </div>
            <div className="p-4">
              <div className="text-5xl lg:text-6xl font-heading font-bold text-lta-blue mb-2">200+</div>
              <div className="text-lg font-medium text-white/80 uppercase tracking-widest">Subjects Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-lta-charcoal mb-4">
              Common Questions
            </h2>
          </div>

          <div className="space-y-2">
            <FAQItem 
              question="What do I need to apply?" 
              answer="You'll need a reliable internet connection, a computer with a webcam, and demonstrated expertise in your subject area. Previous teaching experience is a plus but not strictly mandatory if you can demonstrate strong communication skills."
            />
            <FAQItem 
              question="How much can I earn?" 
              answer="Earnings vary based on subject complexity and experience level. Our tutors earn competitive rates that are significantly higher than the industry average, with opportunities for bonuses based on student retention and satisfaction."
            />
            <FAQItem 
              question="Do I need a teaching degree?" 
              answer="No, you do not need a formal teaching degree. We value subject matter expertise and the ability to explain concepts clearly. Many of our top tutors are industry professionals, graduate students, or passionate experts in their field."
            />
          </div>
        </div>
      </section>

      {/* Sticky Bottom CTA */}
      <section className="py-12 bg-lta-blue text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6">Ready to inspire the next generation?</h2>
          <Button 
            size="lg" 
            className="bg-white text-lta-blue hover:bg-lta-neutral-50 shadow-xl"
            onClick={handleStartEarning}
          >
            Start Earning
          </Button>
        </div>
      </section>

    </div>
  );
};

export default TutoringJobsPage;
