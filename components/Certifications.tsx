
import React from 'react';

const certifications = [
  {
    title: 'Basic Computer Diploma',
    description: '3-month comprehensive program covering essential computer skills and digital literacy.'
  },
  {
    title: 'Cybercrime Investigation & Digital Forensics',
    description: 'Specialized training in investigating cybercrimes and conducting digital forensic analysis.'
  },
  {
    title: 'Drone Forensic Training Program',
    description: 'Aeroworks Technologies & Forensic Experts (2025) - Focused on UAV analysis, evidence extraction, and forensic methodologies in aerial systems.'
  }
];

const Certifications: React.FC = () => {
  return (
    <section id="certifications" className="py-20">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-5xl font-serif font-bold mb-12">Professional Certifications</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <div key={index} className="text-left p-6">
              <h3 className="text-2xl font-serif text-[#e5987e] font-semibold mb-2">{cert.title}</h3>
              <p className="text-[#f3e9d2]/80">{cert.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
