import React, { useState } from 'react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import Button from './Button';
import { useModal } from '../context/ModalContext';

type Step = 'who' | 'goal' | 'contact';

const MatchingWizard: React.FC = () => {
  const [step, setStep] = useState<Step>('who');
  const [direction, setDirection] = useState<'forward' | 'backward'>('forward');
  const [formData, setFormData] = useState({
    who: '',
    goal: '',
    name: '',
    email: '',
    postalCode: ''
  });
  const { openModal } = useModal();

  const handleSelection = (key: 'who' | 'goal', value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
    setDirection('forward');
    if (key === 'who') setTimeout(() => setStep('goal'), 300);
    if (key === 'goal') setTimeout(() => setStep('contact'), 300);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit the data.
    // For now, we'll open the lead capture modal or show success.
    console.log('Wizard Data:', formData);
    openModal({ source: 'wizard_completed' });
  };

  const StepIndicator = ({ current }: { current: Step }) => {
    const steps: Step[] = ['who', 'goal', 'contact'];
    const currentIndex = steps.indexOf(current);
    
    return (
      <div className="flex items-center justify-center gap-2 mb-8">
        {steps.map((s, idx) => (
          <div 
            key={s}
            className={`h-2 rounded-full transition-all duration-300 ${
              idx <= currentIndex ? 'w-8 bg-lta-green' : 'w-2 bg-slate-200'
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 w-full max-w-md mx-auto border border-slate-100">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-slate-900">Find Your Perfect Tutor</h3>
        <p className="text-slate-500 text-sm">Takes less than 60 seconds</p>
      </div>

      <StepIndicator current={step} />

      <div className="min-h-[300px] relative overflow-hidden">
        {/* Step 1: Who */}
        <div className={`transition-all duration-500 absolute inset-0 w-full ${
          step === 'who' ? 'opacity-100 translate-x-0 relative' : 
          step === 'goal' || step === 'contact' ? 'opacity-0 -translate-x-full absolute pointer-events-none' : ''
        }`}>
          <h4 className="text-lg font-semibold text-slate-800 mb-4 text-center">Who needs tutoring?</h4>
          <div className="space-y-3">
            <button 
              onClick={() => handleSelection('who', 'student')}
              className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                formData.who === 'student' ? 'border-lta-green bg-lta-green/5' : 'border-slate-100 hover:border-lta-green/50'
              }`}
            >
              <span className="font-medium text-slate-700">I do (Student)</span>
              <ChevronRight className={`w-5 h-5 text-slate-400 group-hover:text-lta-green transition-colors ${formData.who === 'student' ? 'text-lta-green' : ''}`} />
            </button>
            <button 
              onClick={() => handleSelection('who', 'parent')}
              className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                formData.who === 'parent' ? 'border-lta-green bg-lta-green/5' : 'border-slate-100 hover:border-lta-green/50'
              }`}
            >
              <span className="font-medium text-slate-700">My child</span>
              <ChevronRight className={`w-5 h-5 text-slate-400 group-hover:text-lta-green transition-colors ${formData.who === 'parent' ? 'text-lta-green' : ''}`} />
            </button>
          </div>
        </div>

        {/* Step 2: Goal */}
        <div className={`transition-all duration-500 absolute inset-0 w-full ${
          step === 'goal' ? 'opacity-100 translate-x-0 relative' : 
          step === 'who' ? 'opacity-0 translate-x-full absolute pointer-events-none' : 
          step === 'contact' ? 'opacity-0 -translate-x-full absolute pointer-events-none' : ''
        }`}>
          <h4 className="text-lg font-semibold text-slate-800 mb-4 text-center">What is your main goal?</h4>
          <div className="space-y-3">
            {['Class Help', 'Test Prep', 'Learn New Skill'].map((goal) => (
              <button 
                key={goal}
                onClick={() => handleSelection('goal', goal)}
                className={`w-full p-4 rounded-xl border-2 transition-all flex items-center justify-between group ${
                  formData.goal === goal ? 'border-lta-green bg-lta-green/5' : 'border-slate-100 hover:border-lta-green/50'
                }`}
              >
                <span className="font-medium text-slate-700">{goal}</span>
                <ChevronRight className={`w-5 h-5 text-slate-400 group-hover:text-lta-green transition-colors ${formData.goal === goal ? 'text-lta-green' : ''}`} />
              </button>
            ))}
          </div>
          <button 
            onClick={() => { setDirection('backward'); setStep('who'); }}
            className="mt-6 text-sm text-slate-400 hover:text-slate-600 underline w-full text-center"
          >
            Back
          </button>
        </div>

        {/* Step 3: Contact */}
        <div className={`transition-all duration-500 absolute inset-0 w-full ${
          step === 'contact' ? 'opacity-100 translate-x-0 relative' : 
          'opacity-0 translate-x-full absolute pointer-events-none'
        }`}>
          <h4 className="text-lg font-semibold text-slate-800 mb-4 text-center">Let's get you matched</h4>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input 
                type="text" 
                placeholder="Full Name" 
                required
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-lta-green focus:ring-2 focus:ring-lta-green/20 outline-none transition-all"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder="Email Address" 
                required
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-lta-green focus:ring-2 focus:ring-lta-green/20 outline-none transition-all"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <input 
                type="text" 
                placeholder="Postal Code" 
                required
                className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-lta-green focus:ring-2 focus:ring-lta-green/20 outline-none transition-all"
                value={formData.postalCode}
                onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
              />
            </div>
            <Button fullWidth size="lg" className="mt-2 shadow-lg shadow-lta-green/20">
              Find My Tutor
            </Button>
          </form>
          <button 
            onClick={() => { setDirection('backward'); setStep('goal'); }}
            className="mt-6 text-sm text-slate-400 hover:text-slate-600 underline w-full text-center"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default MatchingWizard;
