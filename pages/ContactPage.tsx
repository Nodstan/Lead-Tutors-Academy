import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Loader2 } from 'lucide-react';
import Button from '../components/Button';

const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Tutoring Inquiry',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', phone: '', subject: 'Tutoring Inquiry', message: '' });

    // Reset success message after 5 seconds
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="animate-in fade-in duration-500">
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-lta-deepBlue to-lta-neutral-900 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
            backgroundSize: '30px 30px'
        }}></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
            Get in Touch with <span className="text-lta-green">Lead Tutors</span>
          </h1>
          <p className="text-xl text-lta-neutral-200 max-w-2xl mx-auto leading-relaxed">
            Have questions about our programs or need guidance for your child? Our academic advisors are here to help you achieve academic excellence.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Left Side: Contact Form */}
            <div className="bg-lta-neutral-50 p-8 md:p-10 rounded-3xl border border-lta-neutral-100 shadow-sm">
              <h2 className="text-2xl font-heading font-bold text-lta-charcoal mb-8">Send us a Message</h2>
              
              {isSubmitted ? (
                <div className="bg-green-50 border border-green-200 p-8 rounded-2xl text-center animate-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-green-900 mb-2">Thank You!</h3>
                  <p className="text-green-700">Your message has been sent successfully. We'll get back to you shortly.</p>
                  <Button 
                    variant="outline" 
                    className="mt-6 border-green-200 text-green-700 hover:bg-green-100"
                    onClick={() => setIsSubmitted(false)}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-lta-charcoal mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-lta-charcoal mb-2">Email Address</label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all"
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-lta-charcoal mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-3 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all"
                        placeholder="(555) 000-0000"
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-lta-charcoal mb-2">Subject</label>
                      <select 
                        className="w-full px-4 py-3 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all bg-white"
                        value={formData.subject}
                        onChange={e => setFormData({...formData, subject: e.target.value})}
                      >
                        <option>Tutoring Inquiry</option>
                        <option>Career Opportunities</option>
                        <option>General Inquiry</option>
                        <option>Technical Support</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-lta-charcoal mb-2">Message</label>
                    <textarea 
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-xl border border-lta-neutral-200 focus:border-lta-blue focus:ring-4 focus:ring-lta-blue/10 outline-none transition-all resize-none"
                      placeholder="Tell us how we can help..."
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>

                  <Button 
                    fullWidth 
                    type="submit" 
                    disabled={isSubmitting}
                    className="py-4 shadow-lg shadow-lta-blue/20 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Send className="w-5 h-5" /> Send Message</>}
                  </Button>
                </form>
              )}
            </div>

            {/* Right Side: Contact Info */}
            <div className="space-y-12">
              <div>
                <h2 className="text-3xl font-heading font-bold text-lta-charcoal mb-8">Contact Information</h2>
                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-lta-blue/10 text-lta-blue rounded-xl flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lta-charcoal">Our Office</h3>
                      <p className="text-lta-neutral-600">123 Education Plaza, Suite 400<br />Toronto, ON M5V 2H1, Canada</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-lta-green/10 text-lta-green rounded-xl flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lta-charcoal">Phone Number</h3>
                      <p className="text-lta-neutral-600">+1 (800) 555-0123</p>
                      <p className="text-xs text-lta-neutral-400">Mon-Fri from 9am to 6pm EST</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-xl flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lta-charcoal">Email Address</h3>
                      <p className="text-lta-neutral-600">info@leadtutors.com</p>
                      <p className="text-lta-neutral-600">support@leadtutors.com</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lta-charcoal">Office Hours</h3>
                      <p className="text-lta-neutral-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                      <p className="text-lta-neutral-600">Saturday: 10:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-3xl overflow-hidden border border-lta-neutral-200 shadow-sm h-64 relative bg-lta-neutral-100 flex items-center justify-center group">
                 <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/light-v10/static/-79.3832,43.6532,12/600x400?access_token=pk.ey')] bg-cover bg-center opacity-50 group-hover:scale-105 transition-transform duration-700"></div>
                 <div className="relative z-10 text-center">
                   <MapPin className="w-10 h-10 text-lta-blue mx-auto mb-2" />
                   <span className="font-bold text-lta-charcoal">Interactive Map Integration</span>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default ContactPage;
