import React from 'react';
import { SERVICE_TIERS } from '../constants';
import { Check } from 'lucide-react';
import Button from './Button';
import { useModal } from '../context/ModalContext';

const Services: React.FC = () => {
  const { openModal } = useModal();
  return (
    <section id="services" className="py-20 bg-lta-white relative">
      <div className="absolute inset-0 bg-lta-pattern pointer-events-none"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-heading font-bold text-lta-charcoal mb-4">
            Intentional Pathways to Excellence
          </h2>
          <p className="text-lta-neutral-600 text-lg">
            Whether you need intensive remediation or enrichment for advanced placement, we have a structured pathway designed for your goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICE_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div 
                key={tier.id} 
                className={`group relative bg-white rounded-[2rem] p-8 transition-all duration-300 hover:-translate-y-2
                  ${tier.popular ? 'shadow-2xl ring-2 ring-lta-green/20' : 'shadow-lg border border-gray-100 hover:shadow-xl'}
                `}
              >
                {tier.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-lta-green via-lta-midBlue to-lta-deepBlue text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                    Most Popular Choice
                  </div>
                )}

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300
                  ${tier.popular ? 'bg-lta-green/10 text-lta-green' : 'bg-lta-blue/10 text-lta-blue group-hover:bg-lta-blue group-hover:text-white'}
                `}>
                  <Icon className="w-7 h-7" />
                </div>

                <h3 className="text-2xl font-heading font-bold text-lta-charcoal mb-3">{tier.title}</h3>
                <p className="text-lta-neutral-600 mb-8 leading-relaxed min-h-[80px]">{tier.description}</p>

                <ul className="space-y-4 mb-8">
                  {tier.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-lta-neutral-800">
                      <div className="mt-0.5 min-w-[1.25rem]">
                         <Check className="w-5 h-5 text-lta-teal" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  variant={tier.popular ? 'primary' : 'outline'} 
                  fullWidth
                  className="rounded-xl"
                  onClick={() => openModal({ source: 'services', service: tier.title })}
                >
                  Learn More
                </Button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;