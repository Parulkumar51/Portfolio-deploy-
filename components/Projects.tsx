import React from 'react';

const projectItems = [
    { number: '01', title: 'AI-Driven Legal Automation', description: 'Contributing to development of AI tools supporting legal automation and decision-making in cheque bounce cases under Section 138 of the Negotiable Instruments Act, combining machine learning, NLP, and legal reasoning.' },
    { number: '02', title: 'Predictive Case Modeling', description: 'Collaborating on case outcome prediction model that analyzes legal precedents and factual patterns to forecast likely case results.' },
    { number: '03', title: 'Document Annotation Framework', description: 'Supporting design of legal document annotation framework, tagging entities such as parties, sections, and court actions for use in training NLP models.' },
    { number: '04', title: 'Knowledge Base Integration', description: 'Assisting in feature extraction and dataset structuring based on legal reasoning and judgment analysis, supporting integration of annotated data into a knowledge base for legal case mapping.' },
];

interface ProjectsProps {
    onNavigate: (page: string) => void;
}

const Projects: React.FC<ProjectsProps> = ({ onNavigate }) => {
    return (
        <section id="projects" className="py-20 bg-black/10">
            <div className="container mx-auto px-6">
                <h2 className="text-5xl font-serif font-bold mb-2">Featured Project: NyAI Legal-AI Systems</h2>
                <p className="text-lg text-[#f3e9d2]/80 mb-1">Legal-AI Systems for Cheque Bounce Case Automation – <span className="text-[#e5987e]">In Progress</span></p>
                <p className="text-md text-[#f3e9d2]/70 mb-12">Legal-AI Research Contributor | National Institute of Technology</p>
                
                <div className="grid md:grid-cols-2 gap-x-8 gap-y-10">
                    {projectItems.map((item, index) => (
                        <div key={index} className="relative pt-8">
                            <div className="absolute top-0 left-0 h-px w-full bg-gradient-to-r from-[#e5987e]/50 to-transparent"></div>
                            <span className="absolute top-0 left-0 text-xl font-bold text-[#e5987e] -translate-y-1/2 bg-[#1a2e2e] pr-2">{item.number}</span>
                            <h3 className="text-2xl font-serif font-semibold mb-2">{item.title}</h3>
                            <p className="text-[#f3e9d2]/80">{item.description}</p>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <button
                        onClick={() => onNavigate('projects')}
                        className="text-[#e5987e] font-semibold group transition-all duration-300"
                    >
                        View Project Details
                        <span className="inline-block transition-transform duration-300 group-hover:translate-x-2 ml-1">&#8594;</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Projects;