
import React from 'react';
import { ShieldCheckIcon, UserRemoveIcon, VideoCameraIcon, CopyrightIcon, ChatBubbleLeftRightIcon, LockClosedIcon } from './Icons';

interface ExpertisePageProps {
  onNavigate: (page: string) => void;
}

const expertiseAreas = [
  {
    icon: <UserRemoveIcon className="w-8 h-8 text-[#e5987e]" />,
    title: 'Cyberharassment & Doxing',
    description: 'In-depth analysis of legal statutes, including anti-stalking laws and civil remedies. Expertise covers the procedural aspects of filing complaints, navigating platform policies for content removal, and the technical side of tracing anonymous perpetrators to ensure accountability.',
  },
  {
    icon: <VideoCameraIcon className="w-8 h-8 text-[#e5987e]" />,
    title: 'Deepfakes & Synthetic Media',
    description: 'Specialized focus on the intersection of torts like defamation and false light with emerging technologies. This includes analyzing intellectual property issues such as the right of publicity and copyright, and addressing the complex evidentiary challenges of authenticating synthetic media in legal proceedings.',
  },
  {
    icon: <CopyrightIcon className="w-8 h-8 text-[#e5987e]" />,
    title: 'Copyright Infringement',
    description: 'Comprehensive knowledge of the Digital Millennium Copyright Act (DMCA), including takedown procedures and safe harbor provisions. Skilled in fair use analysis in a digital context and developing strategies for protecting and enforcing the rights of digital content creators.',
  },
  {
    icon: <LockClosedIcon className="w-8 h-8 text-[#e5987e]" />,
    title: 'Online Child Safety',
    description: 'Deep understanding of national and international legal frameworks aimed at protecting minors online, such as COPPA. Focus on platform liability, content moderation policies, and preventative legal strategies to combat online child sexual exploitation and abuse.',
  },
  {
    icon: <ChatBubbleLeftRightIcon className="w-8 h-8 text-[#e5987e]" />,
    title: 'Online Defamation',
    description: 'Expertise in navigating the complexities of Section 230 of the Communications Decency Act. Proficient in strategies for identifying anonymous defendants through "John Doe" lawsuits, mitigating damages, and managing online reputation for individuals and organizations.',
  },
  {
    icon: <ShieldCheckIcon className="w-8 h-8 text-[#e5987e]" />,
    title: 'Data Privacy & Security Law',
    description: 'Advising on compliance with major data protection regulations like GDPR and CCPA. Experience includes drafting privacy policies, developing incident response plans for data breaches, and ensuring lawful data handling practices for tech-driven businesses.',
  },
];

const ExpertisePage: React.FC<ExpertisePageProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 pt-40 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-serif font-bold text-[#f3e9d2] mb-4">
              Areas of Expertise
            </h1>
            <p className="text-xl text-[#e5987e]">
              In-Depth Knowledge at the Forefront of Cyber Law
            </p>
          </div>

          <div className="space-y-12">
            {expertiseAreas.map((area, index) => (
              <div key={index} className="flex items-start">
                <div className="flex-shrink-0 mr-6 mt-1">
                  {area.icon}
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-[#e5987e] font-semibold mb-2">{area.title}</h2>
                  <p className="text-lg text-[#f3e9d2]/80 leading-relaxed">{area.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button
                onClick={() => onNavigate('home')}
                className="px-8 py-3 bg-transparent border-2 border-[#f3e9d2]/50 text-[#f3e9d2] font-bold rounded-sm hover:bg-[#f3e9d2] hover:text-[#1a2e2e] transition-all duration-300"
            >
                Return to Full Portfolio
            </button>
          </div>
        </div>
      </div>
       <style>{`
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
            animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default ExpertisePage;
