import React from 'react';
import { Star, ShieldCheck, MapPin } from 'lucide-react';
import Button from './Button';

interface Tutor {
  id: number;
  name: string;
  image: string;
  education: string;
  subjects: string[];
  rating: number;
  reviews: number;
}

const TUTORS: Tutor[] = [
  {
    id: 1,
    name: "Sarah Chen",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    education: "University of Toronto - MSc Mathematics",
    subjects: ["Algebra", "Calculus", "Physics"],
    rating: 5.0,
    reviews: 42
  },
  {
    id: 2,
    name: "David Miller",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400",
    education: "McGill University - BA English Lit",
    subjects: ["English", "ESL", "Essay Writing"],
    rating: 4.9,
    reviews: 38
  },
  {
    id: 3,
    name: "Emily Zhang",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400",
    education: "Waterloo - BEng Software Engineering",
    subjects: ["Computer Science", "Chemistry", "Math"],
    rating: 5.0,
    reviews: 29
  },
  {
    id: 4,
    name: "James Wilson",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400",
    education: "York University - MBA",
    subjects: ["Business", "Economics", "Accounting"],
    rating: 4.8,
    reviews: 56
  },
  {
    id: 5,
    name: "Dr. Anita Raj",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=400",
    education: "UBC - PhD Biology",
    subjects: ["Biology", "Chemistry", "MCAT Prep"],
    rating: 5.0,
    reviews: 64
  },
  {
    id: 6,
    name: "Michael Thompson",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400",
    education: "Queen's University - BEd",
    subjects: ["Elementary Math", "Reading", "Special Ed"],
    rating: 4.9,
    reviews: 33
  }
];

const FeaturedTutors: React.FC = () => {
  return (
    <section id="featured-tutors" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Meet Our Top Toronto Tutors
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We rigorously vet every tutor to ensure your child learns from the absolute best.
            Only the top 5% make the cut.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TUTORS.map((tutor) => (
            <div key={tutor.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={tutor.image} 
                  alt={tutor.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-800 shadow-sm flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                  {tutor.rating} ({tutor.reviews})
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                      {tutor.name}
                      <ShieldCheck className="w-4 h-4 text-lta-green" />
                    </h3>
                    <p className="text-xs font-bold text-lta-green uppercase tracking-wide mt-1">Verified Expert</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-slate-500 text-sm mb-4">
                   <div className="w-1 h-1 rounded-full bg-slate-300"></div>
                   <span>{tutor.education}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {tutor.subjects.map(subject => (
                    <span key={subject} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-md">
                      {subject}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <Button fullWidth size="sm">Get Started</Button>
                  <button className="w-full py-2 text-sm font-medium text-slate-500 hover:text-slate-800 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" className="border-slate-300 text-slate-700 hover:bg-slate-50">
            View All Tutors
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedTutors;
