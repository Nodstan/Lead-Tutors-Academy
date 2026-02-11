import React, { useState } from 'react';
import { ChevronRight, Check, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { FormStep, FormData } from '../types';
import { GRADES, SUBJECTS } from '../constants';
import Button from './Button';
import { EMAILJS_CONFIG } from '../config';

const SimpleLeadForm: React.FC = () => {
  const [step, setStep] = useState<FormStep>(FormStep.GRADE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    grade: '',
    subject: '',
    name: '',
    email: '',
    phone: ''
  });

  const handleNext = () => {
    if (step === FormStep.GRADE && !formData.grade) return;
    if (step === FormStep.SUBJECT && !formData.subject) return;
    setStep(prev => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const templateParams = {
        to_name: 'Lead Tutors Academy',
        from_name: formData.name,
        from_email: formData.email,
        phone_number: formData.phone,
        grade_level: formData.grade,
        subject_interest: formData.subject,
        message: `New lead captured for ${formData.grade} - ${formData.subject} (From About Page)`
      };

      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams,
        EMAILJS_CONFIG.PUBLIC_KEY
      );

      alert('Request received! An advisor will contact you shortly.');
      setStep(FormStep.GRADE);
      setFormData({ grade: '', subject: '', name: '', email: '', phone: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('Something went wrong. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((step + 1) / 3) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-lta-neutral-100">
      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-lta-neutral-100">
        <div 
          className="h-full bg-gradient-to-r from-lta-green via-lta-midBlue to-lta-deepBlue transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="p-6">
        <div className="mb-6">
          <h3 className="text-xl font-heading font-bold text-lta-charcoal">
            {step === FormStep.GRADE && "Get matched today."}
            {step === FormStep.SUBJECT && "Select subject."}
            {step === FormStep.CONTACT && "Your plan is ready."}
          </h3>
          <p className="text-lta-neutral-600 text-xs mt-1">
            {step === FormStep.GRADE && "Tell us who needs support."}
            {step === FormStep.SUBJECT && "What do you want to master?"}
            {step === FormStep.CONTACT && "Where should we send it?"}
          </p>
        </div>

        {/* Step 1: Grade Selection */}
        {step === FormStep.GRADE && (
          <div className="space-y-3 animate-in slide-in-from-right-8 fade-in duration-300">
            <div className="grid grid-cols-2 gap-3">
              {GRADES.map((g) => (
                <button
                  key={g}
                  onClick={() => setFormData({ ...formData, grade: g })}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all text-left flex justify-between items-center group
                    ${formData.grade === g 
                      ? 'border-lta-blue bg-lta-blue/5 text-lta-blue shadow-sm' 
                      : 'border-lta-neutral-200 hover:border-lta-blue/50 hover:bg-slate-50 text-lta-charcoal'
                    }`}
                >
                  {g}
                  {formData.grade === g && <Check className="w-4 h-4 text-lta-blue" />}
                </button>
              ))}
            </div>
            <div className="pt-4">
              <Button 
                fullWidth 
                onClick={handleNext}
                disabled={!formData.grade}
                className="flex items-center justify-center gap-2"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Subject Selection */}
        {step === FormStep.SUBJECT && (
          <div className="space-y-3 animate-in slide-in-from-right-8 fade-in duration-300">
            <div className="grid grid-cols-2 gap-3">
              {SUBJECTS.map((s) => (
                <button
                  key={s}
                  onClick={() => setFormData({ ...formData, subject: s })}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all text-left flex justify-between items-center
                    ${formData.subject === s 
                      ? 'border-lta-blue bg-lta-blue/5 text-lta-blue shadow-sm' 
                      : 'border-lta-neutral-200 hover:border-lta-blue/50 hover:bg-slate-50 text-lta-charcoal'
                    }`}
                >
                  {s}
                  {formData.subject === s && <Check className="w-4 h-4 text-lta-blue" />}
                </button>
              ))}
            </div>
            <div className="pt-4 flex gap-3">
              <Button variant="ghost" onClick={() => setStep(prev => prev - 1)}>Back</Button>
              <Button 
                fullWidth 
                onClick={handleNext}
                disabled={!formData.subject}
                className="flex items-center justify-center gap-2"
              >
                Next <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Contact Info */}
        {step === FormStep.CONTACT && (
          <form onSubmit={handleSubmit} className="space-y-4 animate-in slide-in-from-right-8 fade-in duration-300">
            <div>
              <label className="block text-xs font-bold text-lta-charcoal mb-1.5">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-2.5 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all text-sm"
                placeholder="Jane Doe"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-lta-charcoal mb-1.5">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-2.5 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all text-sm"
                placeholder="jane@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-lta-charcoal mb-1.5">Phone Number</label>
              <input 
                type="tel" 
                required
                className="w-full px-4 py-2.5 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all text-sm"
                placeholder="(555) 000-0000"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            
            <div className="pt-2 flex gap-3">
              <Button variant="ghost" onClick={() => setStep(prev => prev - 1)}>Back</Button>
              <Button 
                fullWidth 
                type="submit" 
                disabled={isSubmitting}
                className="flex items-center justify-center gap-2 shadow-lg shadow-lta-blue/20"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Get My Plan'}
              </Button>
            </div>
            <p className="text-[10px] text-center text-lta-neutral-400 mt-2">
              By clicking above, you agree to our Terms of Service and Privacy Policy.
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default SimpleLeadForm;
