import React from 'react';
import { ShieldCheckIcon, UserRemoveIcon, VideoCameraIcon, CopyrightIcon, ChatBubbleLeftRightIcon, LockClosedIcon } from './Icons';

const caseTypes = [
  {
    icon: <UserRemoveIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />,
    title: 'Cyberharassment & Doxing',
    description: 'Addressing online harassment, stalking, and the non-consensual release of private information to protect individual safety and privacy.',
  },
  {
    icon: <VideoCameraIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />,
    title: 'Deepfakes & Synthetic Media',
    description: 'Navigating the legal complexities of AI-generated media, including issues of defamation, impersonation, and intellectual property.',
  },
  {
    icon: <CopyrightIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />,
    title: 'Copyright Infringement',
    description: 'Protecting digital content creators and rights holders against the unauthorized use and distribution of their work online.',
  },
  {
    icon: <LockClosedIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />,
    title: 'Online Child Safety',
    description: 'Combating online child sexual exploitation by leveraging legal frameworks and technological safeguards to protect minors.',
  },
  {
    icon: <ChatBubbleLeftRightIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />,
    title: 'Online Defamation',
    description: 'Managing cases of libel and slander spread through digital platforms, working to restore reputations and mitigate damages.',
  },
  {
    icon: <ShieldCheckIcon className="w-8 h-8 mx-auto mb-4 text-[#e5987e]" />,
    title: 'And More...',
    description: 'Expertise extends to data breaches, phishing scams, online fraud, and other emerging areas of cybercrime and digital law.',
  },
];

interface CaseTypesProps {
  onNavigate: (page: string) => void;
}

const CaseTypes: React.FC<CaseTypesProps> = ({ onNavigate }) => {
  return (
    <section id="expertise" className="py-20 bg-black/10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-serif font-bold mb-12">Areas of Focus in Cyber Law</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseTypes.map((item, index) => (
            <div key={index} className="bg-[#1a2e2e] p-8 border border-[#f3e9d2]/20 rounded-sm hover:shadow-xl hover:border-[#e5987e]/50 transition-all duration-300 transform hover:-translate-y-2 text-center">
              {item.icon}
              <h3 className="text-2xl font-serif text-[#e5987e] font-semibold mb-3">{item.title}</h3>
              <p className="text-[#f3e9d2]/80">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
            <button
                onClick={() => onNavigate('expertise')}
                className="text-[#e5987e] font-semibold group transition-all duration-300"
            >
                Explore My Expertise in Detail
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-1">&#8594;</span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default CaseTypes;
