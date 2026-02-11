import React from 'react';
import { ArrowRight } from 'lucide-react';

const SUBJECTS = {
  Math: ['Algebra', 'Geometry', 'Calculus', 'Statistics', 'Trigonometry'],
  Science: ['Physics', 'Chemistry', 'Biology', 'Computer Science', 'Environmental Science'],
  English: ['Essay Writing', 'ESL', 'Literature', 'Reading Comprehension', 'Creative Writing'],
  "Test Prep": ['SAT', 'ACT', 'SSAT', 'MCAT', 'LSAT']
};

const SubjectDirectory: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Find Tutors by Subject</h2>
          <div className="h-1 w-20 bg-lta-green mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {Object.entries(SUBJECTS).map(([category, subjects]) => (
            <div key={category}>
              <h3 className="text-lg font-bold text-slate-900 mb-4 border-b border-slate-100 pb-2">
                {category}
              </h3>
              <ul className="space-y-3">
                {subjects.map(subject => (
                  <li key={subject}>
                    <a href="#" className="text-slate-600 hover:text-lta-blue transition-colors text-sm flex items-center group">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mr-2 group-hover:bg-lta-green transition-colors"></span>
                      {subject}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#" className="text-lta-green font-bold text-sm flex items-center mt-2 group">
                    View All <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SubjectDirectory;
