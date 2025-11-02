
import React from 'react';
import { BriefcaseIcon, ScaleIcon, EyeIcon } from './Icons';

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 pt-40 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-serif font-bold text-[#f3e9d2] mb-4">
              About Parul Kumar
            </h1>
            <p className="text-xl text-[#e5987e]">
              Pioneering Digital Justice Through Law and Technology
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center mb-16">
            <div className="md:col-span-1">
                <img 
                    src="https://picsum.photos/seed/lawtech/600/800"
                    alt="Abstract image representing law and technology"
                    className="rounded-lg shadow-2xl object-cover w-full h-full"
                />
            </div>
            <div className="md:col-span-2">
                <h2 className="text-3xl font-serif text-[#e5987e] font-semibold mb-4">My Passion</h2>
                <p className="text-lg text-[#f3e9d2]/80 mb-4 leading-relaxed">
                    I'm passionate about leveraging technology to advance legal frameworks and drive digital justice initiatives. With expertise spanning cyber law, AI governance, and digital forensics, I'm ready to contribute to innovative legal policy development.
                </p>
                <p className="text-lg text-[#f3e9d2]/80 leading-relaxed">
                    Whether it's collaborating on legal-tech projects, delving into cybercrime investigations, or discussing the future of AI governance, I am driven by the challenge of navigating the complex intersection of law and emerging technologies.
                </p>
            </div>
          </div>
          
          <div className="bg-black/10 p-8 rounded-sm mb-16 border border-f3e9d2/10">
            <h2 className="text-3xl font-serif text-[#e5987e] font-semibold mb-4 text-center">Mission Statement</h2>
            <p className="text-xl text-center text-[#f3e9d2]/90 italic leading-relaxed">
                "To foster technology-driven legal frameworks and policymaking aimed at digital justice and cybercrime prevention, and to drive impactful legal policy development in the evolving landscape of technology law."
            </p>
          </div>

          <div>
             <h2 className="text-3xl font-serif text-[#e5987e] font-semibold mb-8 text-center">Core Competencies</h2>
             <div className="space-y-6">
                <div className="flex items-start">
                    <ScaleIcon className="w-8 h-8 text-[#e5987e] mr-5 mt-1 flex-shrink-0"/>
                    <div>
                        <h3 className="text-xl font-serif font-semibold">Cyber Law & Crime Investigation</h3>
                        <p className="text-[#f3e9d2]/80">A deep understanding of investigation methodologies, digital forensics, and analyzing legal precedents related to cyber fraud and digital transactions.</p>
                    </div>
                </div>
                 <div className="flex items-start">
                    <BriefcaseIcon className="w-8 h-8 text-[#e5987e] mr-5 mt-1 flex-shrink-0"/>
                    <div>
                        <h3 className="text-xl font-serif font-semibold">AI Governance & Policy</h3>
                        <p className="text-[#f3e9d2]/80">Focused on the ethical implications of AI, contributing to the development of frameworks for responsible AI, and utilizing AI prompt engineering for complex legal applications.</p>
                    </div>
                </div>
                 <div className="flex items-start">
                    <EyeIcon className="w-8 h-8 text-[#e5987e] mr-5 mt-1 flex-shrink-0"/>
                    <div>
                        <h3 className="text-xl font-serif font-semibold">Legal Tech & Automation</h3>
                        <p className="text-[#f3e9d2]/80">Hands-on experience with innovative projects like NyAI Legal-AI Systems, contributing to AI-driven legal automation, predictive case modeling, and knowledge base integration.</p>
                    </div>
                </div>
             </div>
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

export default ProfilePage;
