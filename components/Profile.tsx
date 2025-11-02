
import React from 'react';

const profileItems = [
  {
    title: 'Legal Expertise',
    description: 'Specializing in cyber law, AI governance, and digital justice frameworks with comprehensive legal research capabilities.',
  },
  {
    title: 'Research & Analysis',
    description: 'Strong background in legal policy analysis, precedent research, and contributing to innovative legal technology projects.',
  },
  {
    title: 'Community Impact',
    description: 'Experienced in workshops and awareness campaigns on humanitarian action, mediation, and intellectual property rights.',
  },
];

interface ProfileProps {
  onNavigate: (page: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ onNavigate }) => {
  return (
    <section id="profile" className="py-20 bg-black/10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-serif font-bold mb-4">Professional Profile</h2>
        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {profileItems.map((item, index) => (
            <div key={index} className="bg-[#1a2e2e] p-8 border border-[#f3e9d2]/20 rounded-sm hover:shadow-xl hover:border-[#e5987e]/50 transition-all duration-300 transform hover:-translate-y-2">
              <h3 className="text-2xl font-serif text-[#e5987e] font-semibold mb-3">{item.title}</h3>
              <p className="text-[#f3e9d2]/80">{item.description}</p>
            </div>
          ))}
        </div>
        <p className="mt-12 text-lg text-[#f3e9d2]/90 max-w-4xl mx-auto">
          Seeking a position to drive impactful legal policy development and governance initiatives in the evolving landscape of technology law and cybercrime prevention.
        </p>
        <div className="mt-8">
            <button
                onClick={() => onNavigate('profile')}
                className="text-[#e5987e] font-semibold group transition-all duration-300"
            >
                Learn More 
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-1">&#8594;</span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default Profile;
