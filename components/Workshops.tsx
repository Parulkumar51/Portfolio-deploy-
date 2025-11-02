
import React from 'react';
import { UsersIcon, ScaleIcon, DocumentTextIcon } from './Icons';

const workshops = [
  {
    icon: <UsersIcon className="w-10 h-10 text-[#1a2e2e]" />,
    title: 'Youth In Humanitarian Action',
    workshop: 'One Day National Awareness Workshop on "RED CROSS VOLUNTEERISM & LEGAL CONTRIBUTION"',
    description: 'Focused on youth engagement in humanitarian initiatives and legal frameworks supporting volunteer action.'
  },
  {
    icon: <ScaleIcon className="w-10 h-10 text-[#1a2e2e]" />,
    title: 'Mediation Training Programme',
    workshop: 'Two Days workshop on "Mediation Training Programme"',
    description: 'Organized by Centre for Research Alternative Dispute Resolution and Pro Bono Club, developing skills in conflict resolution and mediation techniques.'
  },
  {
    icon: <DocumentTextIcon className="w-10 h-10 text-[#1a2e2e]" />,
    title: 'Patent Drafting Techniques',
    workshop: 'One Day workshop on "Techniques of Patent Drafting"',
    description: 'Organized by Centre for Innovation and Intellectual Property Rights, Rajiv Gandhi National University of Law, Punjab.'
  }
];

const Workshops: React.FC = () => {
  return (
    <section id="workshops" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-serif font-bold mb-12">Professional Development Workshops</h2>
        <div className="space-y-8">
          {workshops.map((item, index) => (
            <div key={index} className="flex flex-col md:flex-row items-center">
              <div className="flex-shrink-0 mb-4 md:mb-0 md:mr-8 w-24 h-24 bg-[#e5987e] rounded-sm flex items-center justify-center transform -rotate-6">
                 <div className="transform rotate-6">{item.icon}</div>
              </div>
              <div>
                <h3 className="text-2xl font-serif text-[#e5987e] font-semibold">{item.title}</h3>
                <p className="text-lg font-semibold text-[#f3e9d2]/90 italic">{item.workshop}</p>
                <p className="text-[#f3e9d2]/80 mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Workshops;
