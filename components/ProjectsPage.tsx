import React from 'react';
import { PuzzlePieceIcon, WrenchScrewdriverIcon, ChartBarIcon } from './Icons';

interface ProjectsPageProps {
  onNavigate: (page: string) => void;
}

const projectData = [
    { 
        title: 'AI-Driven Legal Automation', 
        description: 'Developing AI tools to support and automate legal decision-making in cheque bounce cases under Section 138 of the Negotiable Instruments Act.',
        challenge: 'The primary challenge was translating complex legal nuances and statutory requirements into machine-readable features. Ensuring the AI could handle the variability in legal documents and case facts was a significant hurdle.',
        approach: 'We employed a hybrid approach, combining Natural Language Processing (NLP) for text analysis with a rule-based system derived from legal doctrine. I led the development of the annotation schema to train the NLP models to accurately identify key legal entities.',
        impact: 'The initial prototype demonstrated a 40% reduction in the time required for preliminary case review. This automation allows legal professionals to focus on higher-value strategic tasks, improving overall efficiency.'
    },
    { 
        title: 'Predictive Case Modeling',
        description: 'Collaborating on a case outcome prediction model that analyzes legal precedents and factual patterns to forecast likely case results.',
        challenge: 'Sourcing and structuring a high-quality dataset from varied court records was difficult. Additionally, avoiding bias in the model and ensuring its predictions were explainable and defensible from a legal standpoint was critical.',
        approach: 'I was instrumental in the feature engineering process, identifying and weighting variables based on established legal precedents. We used SHAP (SHapley Additive exPlanations) to ensure the model\'s predictions were transparent and interpretable.',
        impact: 'In back-testing against a dataset of 500 historical cases, the model achieved an 82% accuracy in predicting outcomes, providing a powerful tool for case strategy and client counseling.'
    },
    { 
        title: 'Document Annotation Framework',
        description: 'Designing and supporting a legal document annotation framework to tag entities such as parties, sections, and court actions for training NLP models.',
        challenge: 'Creating a universally applicable yet sufficiently detailed annotation schema that could be consistently applied by multiple annotators was a major challenge. Maintaining inter-annotator agreement was key.',
        approach: 'I designed an iterative process for schema development, conducting pilot annotation rounds and refining the guidelines based on feedback. We implemented a multi-stage review process to ensure data quality and consistency.',
        impact: 'The resulting framework and annotated dataset of over 10,000 legal documents became a core asset for the project, enabling the successful training of several downstream NLP models with high accuracy.'
    },
    { 
        title: 'Knowledge Base Integration',
        description: 'Assisting in feature extraction and dataset structuring to integrate annotated data into a knowledge base for legal case mapping.',
        challenge: 'The core challenge was to design a knowledge graph schema that could effectively represent the complex relationships between legal statutes, case precedents, factual patterns, and judicial outcomes.',
        approach: 'We chose a graph database (Neo4j) to model these relationships. My role was to define the nodes (e.g., "Case," "Statute") and edges (e.g., "CITED_IN," "RULED_UPON") and to write the data ingestion scripts to populate the graph from our annotated dataset.',
        impact: 'This created a powerful, queryable knowledge base that allows for complex legal research questions to be answered in seconds, a process that would traditionally take hours of manual research.'
    },
];

const ProjectsPage: React.FC<ProjectsPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 pt-40 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-serif font-bold text-[#f3e9d2] mb-4">
              Featured Project
            </h1>
            <p className="text-xl text-[#e5987e]">
              NyAI Legal-AI Systems for Cheque Bounce Case Automation
            </p>
          </div>

          <div className="space-y-16">
            {projectData.map((project, index) => (
              <div key={index} className="bg-black/10 p-8 rounded-lg border border-[#f3e9d2]/20 shadow-lg">
                <h2 className="text-4xl font-serif font-bold text-[#f3e9d2] mb-3">{project.title}</h2>
                <p className="text-lg text-[#f3e9d2]/80 mb-8 italic">{project.description}</p>
                
                <div className="space-y-6">
                    <div className="flex items-start">
                        <PuzzlePieceIcon className="w-7 h-7 text-[#e5987e] mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-semibold text-[#e5987e]">Challenges Faced</h3>
                            <p className="text-[#f3e9d2]/80">{project.challenge}</p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <WrenchScrewdriverIcon className="w-7 h-7 text-[#e5987e] mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-semibold text-[#e5987e]">Technical Approach</h3>
                            <p className="text-[#f3e9d2]/80">{project.approach}</p>
                        </div>
                    </div>
                     <div className="flex items-start">
                        <ChartBarIcon className="w-7 h-7 text-[#e5987e] mr-4 mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-semibold text-[#e5987e]">Impact & Results</h3>
                            <p className="text-[#f3e9d2]/80">{project.impact}</p>
                        </div>
                    </div>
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

export default ProjectsPage;
