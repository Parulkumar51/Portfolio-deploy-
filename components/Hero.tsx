
import React from 'react';

interface HeroProps {
  onNavigate: (page: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="min-h-screen flex items-center bg-[#1a2e2e]">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <h1 className="text-6xl lg:text-8xl font-serif font-bold text-[#f3e9d2] mb-4">
              Parul Kumar
            </h1>
            <p className="text-lg lg:text-xl text-[#f3e9d2]/80 leading-relaxed max-w-xl mx-auto md:mx-0">
              Law graduate specializing in cyber law and AI governance with strong research skills in legal policy analysis and public speaking. Committed to fostering technology-driven legal frameworks and policymaking aimed at digital justice and cybercrime prevention.
            </p>
            <div className="mt-8 flex justify-center md:justify-start space-x-4">
              <button
                onClick={() => onNavigate('profile')}
                className="px-6 py-3 bg-[#e5987e] border-2 border-[#e5987e] text-[#1a2e2e] font-bold rounded-sm hover:bg-transparent hover:text-[#e5987e] transition-all duration-300"
              >
                View Profile
              </button>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-transparent border-2 border-[#f3e9d2]/50 text-[#f3e9d2] font-bold rounded-sm hover:bg-[#f3e9d2] hover:text-[#1a2e2e] transition-all duration-300"
              >
                LinkedIn
              </a>
            </div>
          </div>
          <div className="w-full h-auto rounded-lg overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/courthouse/800/600" 
              alt="Stylized image of a courthouse"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
