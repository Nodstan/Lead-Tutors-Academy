import React from 'react';
import { Monitor, Award, Map, Quote } from 'lucide-react';
import SimpleLeadForm from '../components/SimpleLeadForm';

const AboutUsPage: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-lta-deepBlue to-lta-neutral-900 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 z-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '30px 30px'
        }}></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            {/* Left Content */}
            <div className="text-white space-y-6">
              <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm font-medium backdrop-blur-sm border border-white/10 mb-2">
                About Lead Tutors Academy
              </div>
              <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight">
                Our Mission is to <br />
                <span className="text-lta-green">Help People Learn.</span>
              </h1>
              <p className="text-xl text-lta-neutral-200 max-w-lg leading-relaxed">
                We believe that personalized instruction is the fastest path to confidence and academic success.
              </p>
            </div>

            {/* Right Content - Lead Form */}
            <div className="max-w-md mx-auto lg:ml-auto w-full">
              <SimpleLeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Founder's Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            
            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-[4/5] bg-lta-neutral-100 rounded-2xl overflow-hidden shadow-xl">
                 <div className="w-full h-full flex items-center justify-center bg-lta-neutral-200 text-lta-neutral-400">
                    {/* Placeholder for Founder Image */}
                    <span className="text-lg font-medium">Founder Image</span>
                 </div>
              </div>
              {/* Decorative Element */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-lta-green/10 rounded-full blur-2xl"></div>
            </div>

            {/* Narrative Content */}
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-lta-charcoal mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-lta-neutral-600 leading-relaxed text-lg">
                <p>
                  Lead Tutors Academy was born out of a simple observation: every student has the potential to excel, but not every student learns the same way.
                </p>
                <p>
                  Founded by a team of educators and industry professionals, we saw a gap between traditional classroom instruction and the individual needs of students. We set out to bridge that gap with a platform that prioritizes connection, expertise, and measurable growth.
                </p>
                <p>
                  Today, we are proud to be a trusted partner for families across the country, making high-quality education accessible, reliable, and truly personal.
                </p>
              </div>

              {/* Quote Block */}
              <div className="mt-10 p-6 bg-lta-neutral-50 rounded-xl border-l-4 border-lta-blue relative">
                <Quote className="absolute top-4 left-4 w-8 h-8 text-lta-blue/20 transform rotate-180" />
                <p className="italic text-lta-charcoal font-medium relative z-10 pl-4">
                  "Education isn't just about filling a bucket; it's about lighting a fire. Our goal is to ignite that curiosity in every student we meet."
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Vision and Values (Icon Grid) */}
      <section className="py-20 bg-lta-neutral-50 border-t border-lta-neutral-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-lta-charcoal mb-4">
              Our Core Values
            </h2>
            <p className="text-lta-neutral-600">
              The principles that guide every session, every match, and every success story.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-lta-neutral-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-lta-blue">
                <Monitor className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-lta-charcoal mb-3">Innovative Technology</h3>
              <p className="text-lta-neutral-600 leading-relaxed">
                We leverage a state-of-the-art online learning platform that makes connecting, scheduling, and learning seamless from anywhere in the world.
              </p>
            </div>

            {/* Value 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-lta-neutral-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 text-lta-green">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-lta-charcoal mb-3">Vetted Experts</h3>
              <p className="text-lta-neutral-600 leading-relaxed">
                Our tutors aren't just knowledgeable; they are mentors from top universities like Toronto, McGill, and Waterloo, rigorously vetted for their teaching ability.
              </p>
            </div>

            {/* Value 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-lta-neutral-100">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 text-indigo-600">
                <Map className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-lta-charcoal mb-3">Personalized Roadmaps</h3>
              <p className="text-lta-neutral-600 leading-relaxed">
                No two students are alike. We build 1-on-1 custom learning plans that adapt to your child's pace, strengths, and goals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trust Signals & Media */}
      <section className="py-16 bg-white border-t border-lta-neutral-200">
        <div className="container mx-auto px-4 md:px-6">
          
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 border-b border-lta-neutral-100 pb-12">
            <div className="text-center">
              <p className="text-4xl font-heading font-bold text-lta-blue mb-1">1,000+</p>
              <p className="text-sm font-medium text-lta-neutral-500 uppercase tracking-wide">Hours Taught</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-heading font-bold text-lta-blue mb-1">98%</p>
              <p className="text-sm font-medium text-lta-neutral-500 uppercase tracking-wide">Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-heading font-bold text-lta-blue mb-1">200+</p>
              <p className="text-sm font-medium text-lta-neutral-500 uppercase tracking-wide">Subjects Covered</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-heading font-bold text-lta-blue mb-1">Top 5</p>
              <p className="text-sm font-medium text-lta-neutral-500 uppercase tracking-wide">University Tutors</p>
            </div>
          </div>

          {/* University Ribbon */}
          <div className="text-center">
            <p className="text-sm font-bold text-lta-neutral-400 uppercase tracking-widest mb-8">
              Featured Tutors From
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {/* Text-based logos for simplicity/speed, can be replaced with SVGs */}
              <span className="text-xl font-bold font-serif text-lta-charcoal">University of Toronto</span>
              <span className="text-xl font-bold font-serif text-lta-charcoal">McGill University</span>
              <span className="text-xl font-bold font-serif text-lta-charcoal">University of Waterloo</span>
              <span className="text-xl font-bold font-serif text-lta-charcoal">UBC</span>
              <span className="text-xl font-bold font-serif text-lta-charcoal">McMaster</span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
};

export default AboutUsPage;
