import React from 'react';
import { BriefcaseIcon, ScaleIcon, EyeIcon } from './Icons';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
         <div className="hidden md:block">
             <img src="https://picsum.photos/seed/lawbooks/800/1000" alt="A collection of law books" className="rounded-lg shadow-2xl w-full h-auto object-cover"/>
        </div>
        <div>
          <h2 className="text-6xl font-serif font-bold mb-12">Professional Experience</h2>
          <div className="border border-[#f3e9d2]/30 p-6 rounded-sm mb-8">
            <div className="flex items-center mb-2">
              <ScaleIcon className="w-8 h-8 text-[#e5987e] mr-4"/>
              <div>
                <h3 className="text-2xl font-serif font-bold">Legal Intern</h3>
                <p className="text-md text-[#f3e9d2]/80">Advocate B.D. Mishra | District & Session Court, Jhajjar</p>
                <p className="text-sm text-[#e5987e] font-semibold">June 3-31, 2022</p>
              </div>
            </div>
          </div>
          
          <div className="pl-4">
             <div className="flex items-start mb-6">
                 <BriefcaseIcon className="w-7 h-7 text-[#e5987e] mr-5 mt-1 flex-shrink-0"/>
                <div>
                  <h4 className="text-xl font-serif font-semibold">Legal Research Excellence</h4>
                  <p className="text-[#f3e9d2]/80">Researched and summarized key legal precedents on cyber fraud, compiling findings into a comprehensive report that improved team understanding of current laws affecting digital transactions by 60% during briefings.</p>
                </div>
            </div>
            <div className="flex items-start">
                 <EyeIcon className="w-7 h-7 text-[#e5987e] mr-5 mt-1 flex-shrink-0"/>
                <div>
                  <h4 className="text-xl font-serif font-semibold">Courtroom Observation</h4>
                  <p className="text-[#f3e9d2]/80">Attended over 10+ courtroom sessions to observe trial procedures, gaining first-hand knowledge that contributed to a thorough analysis of judicial processes used by the District & Session Court.</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;