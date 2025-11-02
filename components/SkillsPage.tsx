
import React from 'react';
import { ScaleIcon, CodeBracketIcon, UsersIcon } from './Icons';

interface SkillsPageProps {
  onNavigate: (page: string) => void;
}

const skillCategories = [
    {
        title: 'Legal Competencies',
        icon: <ScaleIcon className="w-8 h-8 text-[#e5987e]" />,
        skills: [
            { name: 'Cyber Crime Investigation', description: 'Proficient in methodologies for investigating digital crimes and analyzing electronic evidence.' },
            { name: 'Legal Research and Writing', description: 'Skilled in conducting comprehensive legal research and drafting precise, persuasive legal documents.' },
            { name: 'Public Speaking', description: 'Confident and articulate in presenting complex legal arguments and information to diverse audiences.' },
            { name: 'AI Prompt Engineering', description: 'Expertise in crafting sophisticated prompts for AI systems to generate nuanced legal analysis and content.' },
        ]
    },
    {
        title: 'Technical Proficiencies',
        icon: <CodeBracketIcon className="w-8 h-8 text-[#e5987e]" />,
        skills: [
            { name: 'MS Office Suite, Canva', description: 'High proficiency in standard office software and graphic design tools for professional documentation.' },
            { name: 'HTML, CSS, JavaScript', description: 'Fundamental understanding of web technologies, enabling effective collaboration on legal-tech projects.' },
            { name: 'GitHub, AWS', description: 'Familiarity with version control systems and cloud computing platforms for managing tech projects.' },
            { name: 'OSINT Frameworks', description: 'Skilled in using Open-Source Intelligence techniques for investigative and research purposes.' },
            { name: 'Cybersecurity Tools', description: 'Working knowledge of Kali Linux, Ubuntu, and Parrot OS for security analysis and digital forensics.' },
        ]
    },
    {
        title: 'Professional & Soft Skills',
        icon: <UsersIcon className="w-8 h-8 text-[#e5987e]" />,
        skills: [
            { name: 'AI Software Proficiency', description: 'Adept at utilizing various AI tools and platforms to enhance legal research and workflow efficiency.' },
            { name: 'Team Work and Collaboration', description: 'Proven ability to work effectively in team environments, contributing to shared goals and projects.' },
            { name: 'Active Listening', description: 'Exceptional listening skills, crucial for understanding client needs and complex case details.' },
            { name: 'Analytical Thinking', description: 'Strong ability to dissect complex information, identify key issues, and formulate logical arguments.' },
        ]
    }
];

const SkillsPage: React.FC<SkillsPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 pt-40 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-serif font-bold text-[#f3e9d2] mb-4">
              Core Proficiencies
            </h1>
            <p className="text-xl text-[#e5987e]">
              A Synthesis of Legal Acumen and Technical Skill
            </p>
          </div>

          <div className="space-y-12">
            {skillCategories.map((category, index) => (
              <div key={index}>
                <div className="flex items-center mb-6">
                  {category.icon}
                  <h2 className="text-3xl font-serif text-[#e5987e] font-semibold ml-4">{category.title}</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <h3 className="text-xl font-semibold text-[#f3e9d2]">{skill.name}</h3>
                      <p className="text-[#f3e9d2]/80">{skill.description}</p>
                    </div>
                  ))}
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

export default SkillsPage;
