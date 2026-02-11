import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logoBlue from './assets/logo-blue.svg';
import logoWhite from './assets/logo-white.svg';
import { NAV_ITEMS } from '../constants';
import Button from './Button';
import { useModal } from '../context/ModalContext';

const TUTOR_CATEGORIES = {
  Math: ['Algebra', 'Calculus', 'Statistics', 'Geometry', 'Trigonometry'],
  Science: ['Physics', 'Chemistry', 'Biology', 'Computer Science', 'General Science'],
  "Test Prep": ['SAT', 'ACT', 'SSAT', 'MCAT', 'LSAT'],
  Languages: ['English', 'French', 'Spanish', 'Mandarin', 'ESL'],
  Business: ['Accounting', 'Economics', 'Finance', 'Marketing', 'Management']
};

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const { openModal } = useModal();
  const navigate = useNavigate();
  const location = useLocation();

  const isTutorsPage = location.pathname === '/tutors';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTutorsClick = () => {
    if (isTutorsPage) {
      navigate('/');
    } else {
      navigate('/tutors');
    }
    setMobileMenuOpen(false);
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <img src={isScrolled ? logoBlue : logoWhite} alt="Lead Tutors Academy Logo" className="w-10 h-10 object-contain" />
          <span className={`font-heading font-bold text-xl tracking-tight ${isScrolled ? 'text-lta-charcoal' : 'text-lta-charcoal lg:text-white'}`}>
            Lead Tutors <span className="">Academy</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          
          {/* Tutors Mega Menu */}
          <div 
            className="relative group"
            onMouseEnter={() => setActiveDropdown('tutors')}
            onMouseLeave={() => setActiveDropdown(null)}
          >
            <button 
              className={`flex items-center gap-1 text-sm font-medium hover:text-lta-teal transition-colors py-2 ${isScrolled ? 'text-gray-600' : 'text-white/90 hover:text-white'}`}
              onClick={handleTutorsClick}
            >
              {isTutorsPage ? 'Home' : 'Tutors'} {!isTutorsPage && <ChevronDown className="w-3 h-3" />}
            </button>
            
            {/* Mega Menu Dropdown */}
            {!isTutorsPage && (
              <div className={`absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white rounded-xl shadow-2xl border border-gray-100 p-6 grid grid-cols-3 gap-6 transition-all duration-200 origin-top ${activeDropdown === 'tutors' ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}>
                {Object.entries(TUTOR_CATEGORIES).map(([category, subjects]) => (
                  <div key={category}>
                    <h4 className="font-bold text-slate-900 mb-2 text-sm border-b border-slate-100 pb-1">{category}</h4>
                    <ul className="space-y-1">
                      {subjects.map(subject => (
                        <li key={subject}>
                          <Link to="/tutors" className="text-xs text-slate-600 hover:text-lta-green block py-0.5">
                            {subject}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <div className="col-span-3 bg-slate-50 rounded-lg p-4 mt-2 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-900 text-sm">Need help finding a match?</p>
                    <p className="text-xs text-slate-500">Our advisors can help you choose.</p>
                  </div>
                  <Button size="sm" onClick={() => openModal({ source: 'nav_megamenu' })}>Get Matched</Button>
                </div>
              </div>
            )}
          </div>

          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className={`text-sm font-medium hover:text-lta-teal transition-colors ${isScrolled ? 'text-gray-600' : 'text-white/90 hover:text-white'}`}
            >
              {item.label}
            </a>
          ))}
          <Button 
            size="sm" 
            variant={isScrolled ? 'primary' : 'primary'} 
            className={!isScrolled ? 'shadow-lg shadow-black/20' : ''}
            onClick={() => openModal({ source: 'navigation_header' })}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gray-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu className={isScrolled ? 'text-gray-900' : 'text-gray-900 lg:text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 p-6 md:hidden flex flex-col gap-4 animate-in slide-in-from-top-5 max-h-[80vh] overflow-y-auto">
          
          <div className="border-b border-gray-100 pb-4">
             <button 
               className="flex items-center justify-between w-full text-lg font-medium text-gray-800 py-2"
               onClick={() => {
                 if (isTutorsPage) {
                   handleTutorsClick();
                 } else {
                   setActiveDropdown(activeDropdown === 'mobile-tutors' ? null : 'mobile-tutors');
                 }
               }}
             >
               {isTutorsPage ? 'Home' : 'Tutors'} {!isTutorsPage && <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === 'mobile-tutors' ? 'rotate-180' : ''}`} />}
             </button>
             
             {!isTutorsPage && activeDropdown === 'mobile-tutors' && (
               <div className="pl-4 mt-2 space-y-4">
                 {Object.entries(TUTOR_CATEGORIES).map(([category, subjects]) => (
                   <div key={category}>
                     <h5 className="font-bold text-sm text-slate-900 mb-1">{category}</h5>
                     <ul className="grid grid-cols-2 gap-2">
                       {subjects.map(subject => (
                         <li key={subject} className="text-xs text-slate-500">
                           <Link to="/tutors" onClick={() => setMobileMenuOpen(false)}>
                             {subject}
                           </Link>
                         </li>
                       ))}
                     </ul>
                   </div>
                 ))}
                 <Button 
                    fullWidth 
                    size="sm" 
                    variant="outline"
                    onClick={() => {
                      navigate('/tutors');
                      setMobileMenuOpen(false);
                    }}
                  >
                    View All Tutors
                  </Button>
               </div>
             )}
          </div>

          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-lg font-medium text-gray-800 py-2 border-b border-gray-50"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button 
            fullWidth 
            onClick={() => {
              setMobileMenuOpen(false);
              openModal({ source: 'navigation_mobile' });
            }}
          >
            Get Started
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
