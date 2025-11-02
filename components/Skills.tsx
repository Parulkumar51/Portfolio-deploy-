
import React from 'react';

const legalCompetencies = [
  'Cyber Crime Investigation',
  'Legal Research and Writing',
  'Public Speaking',
  'AI Prompt Engineering',
  'AI Software Proficiency',
  'Team Work and Collaboration',
  'Active Listening',
];

const technicalProficiencies = [
  'MS Word, Excel, Canva',
  'Graphic Designing',
  'HTML, CSS, JavaScript',
  'GitHub, AWS',
  'Kali Linux, Ubuntu, Parrot',
  'OSINT Framework',
];

interface SkillsProps {
    onNavigate: (page: string) => void;
}

const Skills: React.FC<SkillsProps> = ({ onNavigate }) => {
  return (
    <section id="skills" className="py-20 bg-black/10">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl font-serif font-bold text-center mb-12">Technical & Legal Skills</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-3xl font-serif text-[#e5987e] font-semibold mb-6">Legal Competencies</h3>
            <ul className="space-y-3">
              {legalCompetencies.map((skill, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#e5987e] mr-3 mt-1">&#8226;</span>
                  <span className="text-[#f3e9d2]/90">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-3xl font-serif text-[#e5987e] font-semibold mb-6">Technical Proficiencies</h3>
            <ul className="space-y-3">
              {technicalProficiencies.map((skill, index) => (
                <li key={index} className="flex items-start">
                  <span className="text-[#e5987e] mr-3 mt-1">&#8226;</span>
                  <span className="text-[#f3e9d2]/90">{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
         <div className="text-center mt-12">
            <button
                onClick={() => onNavigate('skills')}
                className="text-[#e5987e] font-semibold group transition-all duration-300"
            >
                View Full Details 
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-1">&#8594;</span>
            </button>
        </div>
      </div>
    </section>
  );
};

export default Skills;
