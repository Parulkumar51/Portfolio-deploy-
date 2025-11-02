
import React from 'react';
import { DocumentTextIcon } from './Icons';

interface EducationPageProps {
  onNavigate: (page: string) => void;
}

const educationData = [
    {
        years: '2020 - 2025',
        degree: 'B.A.L.L.B (Hons.)',
        institution: 'Institute of Law, Kurukshetra University, Kurukshetra',
        description: 'A comprehensive five-year integrated law program providing a strong foundation in both legal theory and practical application. The curriculum was specifically tailored to address the complexities of modern legal challenges.',
        details: [
            'Key Modules: Constitutional Law, Cyber Law, Intellectual Property Rights, Criminal Law, Corporate Law.',
            'Activities: Actively participated in moot court competitions and legal aid clinics, honing research and advocacy skills.',
            'Focus: Developed a keen interest in the intersection of technology and law, focusing on emerging jurisprudence related to digital platforms and AI.'
        ]
    },
    {
        years: '2025 - 2026',
        degree: 'L.L.M (Cyber Law & Cyber Crime Investigation)',
        institution: 'National Forensic Science University, Gandhinagar',
        description: 'An advanced, specialized Master of Laws program focused on the technical and legal aspects of cybercrime. This course provided deep insights into digital forensics and the investigation of technology-based offenses.',
        details: [
            'Areas of Focus: Digital Forensics, E-commerce Law, Data Protection & Privacy, Cybercrime Investigation Methodologies.',
            'Thesis: Researched the legal frameworks for AI-driven cybercrime, proposing new models for governance and regulation.',
            'Skills Gained: Proficient in cybercrime investigation techniques, evidence extraction from digital devices, and analysis of complex digital evidence.'
        ]
    },
];

const EducationPage: React.FC<EducationPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 pt-40 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-serif font-bold text-[#f3e9d2] mb-4">
              Academic Journey
            </h1>
            <p className="text-xl text-[#e5987e]">
              Building a Foundation in Law and Technology
            </p>
          </div>

          <div className="relative pl-8 border-l-2 border-[#f3e9d2]/30">
            {educationData.map((edu, index) => (
              <div key={index} className="mb-16 relative">
                <div className="absolute -left-[2.1rem] top-1 w-12 h-12 bg-[#e5987e] rounded-full flex items-center justify-center">
                  <DocumentTextIcon className="w-6 h-6 text-[#1a2e2e]" />
                </div>
                <div className="ml-8">
                  <p className="text-md text-[#e5987e] font-semibold mb-1">{edu.years}</p>
                  <h2 className="text-4xl font-serif font-bold text-[#f3e9d2] mb-2">{edu.degree}</h2>
                  <p className="text-xl text-[#f3e9d2]/80 font-semibold mb-4">{edu.institution}</p>
                  <p className="text-lg text-[#f3e9d2]/70 mb-4">{edu.description}</p>
                  <ul className="space-y-2">
                    {edu.details.map((detail, i) => (
                       <li key={i} className="flex items-start">
                         <span className="text-[#e5987e] mr-3 mt-1">&#8227;</span>
                         <span className="text-[#f3e9d2]/80">{detail}</span>
                       </li>
                    ))}
                  </ul>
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

export default EducationPage;
