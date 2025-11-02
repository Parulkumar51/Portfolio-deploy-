
import React from 'react';

const educationData = [
    {
        years: '2020 - 2025',
        degree: 'B.A.L.L.B (Hons.)',
        institution: 'Institute of Law, Kurukshetra University, Kurukshetra',
        description: 'Comprehensive legal education with focus on emerging technology law and cyber jurisprudence.',
    },
    {
        years: '2025 - 2026',
        degree: 'L.L.M (Cyber Law & Cyber Crime Investigation)',
        institution: 'National Forensic Science University, Gandhinagar',
        description: 'Advanced specialization in cyber law, digital forensics, and cybercrime investigation methodologies.',
    },
];

interface EducationProps {
  onNavigate: (page: string) => void;
}

const Education: React.FC<EducationProps> = ({ onNavigate }) => {
  return (
    <section id="education" className="py-20">
       <div className="container mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div className="relative pl-12">
            <h2 className="text-6xl font-serif font-bold mb-12 md:hidden">Educational Background</h2>
            <div className="absolute top-0 left-0 h-full w-0.5 bg-[#f3e9d2]/30"></div>
             {educationData.map((edu, index) => (
                <div key={index} className="mb-12 relative">
                    <div className="absolute -left-[3.2rem] top-1 w-10 h-10 bg-[#e5987e] rounded-full flex items-center justify-center text-[#1a2e2e] font-bold text-lg">
                        {index + 1}
                    </div>
                    <div className="ml-4">
                        <p className="text-sm text-[#e5987e] font-semibold mb-1">{edu.years}</p>
                        <h3 className="text-3xl font-serif font-bold text-[#f3e9d2] mb-2">{edu.degree}</h3>
                        <p className="text-lg text-[#f3e9d2]/80 font-semibold">{edu.institution}</p>
                        <p className="mt-2 text-[#f3e9d2]/70">{edu.description}</p>
                    </div>
                </div>
            ))}
             <div className="mt-8 pl-4">
                <button
                    onClick={() => onNavigate('education')}
                    className="text-[#e5987e] font-semibold group transition-all duration-300"
                >
                    View Full Details
                    <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-1">&#8594;</span>
                </button>
            </div>
        </div>
        <div className="hidden md:block text-right">
            <h2 className="text-6xl font-serif font-bold">Educational Background</h2>
             <img src="https://picsum.photos/seed/computerforensics/800/600" alt="An abstract image representing computer forensics" className="mt-8 rounded-lg shadow-2xl w-full h-auto object-cover"/>
        </div>
      </div>
    </section>
  );
};

export default Education;
