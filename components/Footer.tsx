import React from 'react';
import { Link } from 'react-router-dom';
import logo from './assets/logo-blue.svg';
import { useModal } from '../context/ModalContext';

const Footer: React.FC = () => {
  const { openModal } = useModal();

  const handleLinkClick = (e: React.MouseEvent, category: string, item: string) => {
    e.preventDefault();
    openModal({ source: 'footer', category, item });
  };

  return (
    <footer className="bg-lta-neutral-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="space-y-4">
             <div className="flex items-center gap-2 mb-6">
              <img src={logo} alt="Lead Tutors Academy Logo" className="w-8 h-8 object-contain" />
              <span className="font-heading font-bold text-lg tracking-tight">
                Lead Tutors <span className="text-lta-blue">Academy</span>
              </span>
            </div>
            <p className="text-lta-neutral-400 text-sm leading-relaxed">
              Empowering the next generation of leaders through intentional mentorship and mastery-based learning.
            </p>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-white">Programs</h4>
            <ul className="space-y-3 text-lta-neutral-400 text-sm">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Programs', 'Private Tutoring')} className="hover:text-lta-green transition-colors">Private Tutoring</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Programs', 'Test Prep')} className="hover:text-lta-green transition-colors">Test Prep</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Programs', 'Academic Coaching')} className="hover:text-lta-green transition-colors">Academic Coaching</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Programs', 'Summer Intensives')} className="hover:text-lta-green transition-colors">Summer Intensives</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-white">Company</h4>
            <ul className="space-y-3 text-lta-neutral-400 text-sm">
              <li><Link to="/about" className="hover:text-lta-green transition-colors">About LTA</Link></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Company', 'Our Methodology')} className="hover:text-lta-green transition-colors">Our Methodology</a></li>
              <li><Link to="/tutoring-jobs" className="hover:text-lta-green transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-lta-green transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-white">Resources</h4>
            <ul className="space-y-3 text-lta-neutral-400 text-sm">
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Resources', 'Blog & Insights')} className="hover:text-lta-green transition-colors">Blog & Insights</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Resources', 'Practice Tests')} className="hover:text-lta-green transition-colors">Practice Tests</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Resources', 'Webinars')} className="hover:text-lta-green transition-colors">Webinars</a></li>
              <li><a href="#" onClick={(e) => handleLinkClick(e, 'Resources', 'Student Success Stories')} className="hover:text-lta-green transition-colors">Student Success Stories</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-lta-neutral-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-lta-neutral-600 text-xs">© 2024 Lead Tutors Academy. All rights reserved.</p>
          <div className="flex gap-6 text-lta-neutral-600 text-xs">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;