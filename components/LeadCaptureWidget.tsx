import React, { useState, useEffect } from 'react';
import { ChevronRight, Check, Loader2, Search } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { FormStep, FormData } from '../types';
import { GRADES, SUBJECTS } from '../constants';
import Button from './Button';
import { useModal } from '../context/ModalContext';
import { EMAILJS_CONFIG } from '../config';

const LeadCaptureWidget: React.FC = () => {
  const { closeModal, modalData } = useModal();
  const [step, setStep] = useState<FormStep>(FormStep.GRADE);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    grade: '',
    subject: '',
    name: '',
    email: '',
    phone: ''
  });

  // Effect to pre-fill data from modal trigger (e.g. clicking "Private Tutoring")
  useEffect(() => {
    if (modalData) {
      if (modalData.service) {
        // If a service was clicked, we might want to auto-select a related subject or just store it
        // For now, let's just log it or maybe start at a specific step if we had more complex logic
        console.log("Opened with context:", modalData);
      }
    }
  }, [modalData]);

  const handleNext = () => {
    if (step === FormStep.GRADE && !formData.grade) return;
    if (step === FormStep.SUBJECT && !formData.subject) return;
    setStep(prev => prev + 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare template parameters
      // Note: You need to match these keys with variables in your EmailJS template
      const templateParams = {
        to_name: 'Lead Tutors Academy',
        from_name: formData.name,
        from_email: formData.email,
        phone_number: formData.phone,
        grade_level: formData.grade,
        subject_interest: formData.subject,
        message: `New lead captured for ${formData.grade} - ${formData.subject}`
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
      closeModal();
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('Something went wrong. Please try again later or call us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const progress = ((step + 1) / 3) * 100;

  return (
    <div className="bg-white p-6 md:p-8 relative overflow-hidden">
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-lta-neutral-100">
        <div 
          className="h-full bg-gradient-to-r from-lta-green via-lta-midBlue to-lta-deepBlue transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-4 mb-6">
        <h3 className="text-2xl font-heading font-bold text-lta-charcoal">
          {step === FormStep.GRADE && "Let's find your perfect match."}
          {step === FormStep.SUBJECT && "What do you want to master?"}
          {step === FormStep.CONTACT && "Your plan is ready."}
        </h3>
        <p className="text-lta-neutral-600 text-sm mt-2">
          {step === FormStep.GRADE && "Start by telling us who needs support."}
          {step === FormStep.SUBJECT && "Select the subject requiring attention."}
          {step === FormStep.CONTACT && "Where should we send your personalized plan?"}
        </p>
      </div>

      {/* Step 1: Grade Selection */}
      {step === FormStep.GRADE && (
        <div className="space-y-3">
          {GRADES.map((grade) => (
            <button
              key={grade}
              onClick={() => {
                setFormData({ ...formData, grade });
                setStep(FormStep.SUBJECT);
              }}
              className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 flex justify-between items-center group
                ${formData.grade === grade 
                  ? 'border-lta-blue bg-lta-blue/5 text-lta-blue font-semibold ring-1 ring-lta-blue' 
                  : 'border-lta-neutral-200 hover:border-lta-midBlue hover:shadow-md'
                }`}
            >
              <span>{grade}</span>
              <ChevronRight className={`w-5 h-5 text-lta-neutral-400 group-hover:text-lta-midBlue transition-transform ${formData.grade === grade ? 'text-lta-blue' : ''}`} />
            </button>
          ))}
        </div>
      )}

      {/* Step 2: Subject Selection */}
      {step === FormStep.SUBJECT && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-lta-neutral-400 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Search subjects (e.g. Algebra)" 
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-2 focus:ring-lta-blue/20 outline-none transition-all"
            />
          </div>
          <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-1">
            {SUBJECTS.map((subject) => (
              <button
                key={subject}
                onClick={() => {
                  setFormData({ ...formData, subject });
                  setStep(FormStep.CONTACT);
                }}
                className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-all duration-200
                  ${formData.subject === subject 
                    ? 'border-lta-blue bg-lta-blue/5 text-lta-blue font-medium' 
                    : 'border-lta-neutral-200 hover:border-lta-midBlue hover:bg-lta-neutral-100'
                  }`}
              >
                {subject}
              </button>
            ))}
          </div>
          <button 
            onClick={() => setStep(FormStep.GRADE)}
            className="text-sm text-lta-neutral-400 hover:text-lta-neutral-600 underline decoration-dotted"
          >
            Back to previous step
          </button>
        </div>
      )}

      {/* Step 3: Contact Form */}
      {step === FormStep.CONTACT && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-lta-blue focus:ring-2 focus:ring-lta-blue/20 outline-none"
              placeholder="Student or Parent Name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              required
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-lta-blue focus:ring-2 focus:ring-lta-blue/20 outline-none"
              placeholder="email@example.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input 
              required
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-lta-blue focus:ring-2 focus:ring-lta-blue/20 outline-none"
              placeholder="(555) 555-5555"
            />
          </div>
          
          <div className="pt-2">
            <Button 
              type="submit" 
              fullWidth 
              size="lg" 
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" /> Processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Get My Plan <Check className="w-5 h-5" />
                </span>
              )}
            </Button>
          </div>
           <button 
            type="button"
            onClick={() => setStep(FormStep.SUBJECT)}
            className="text-sm text-center w-full text-gray-400 hover:text-gray-600 underline decoration-dotted mt-2"
          >
            Change Subject
          </button>
        </form>
      )}
    </div>
  );
};

export default LeadCaptureWidget;
