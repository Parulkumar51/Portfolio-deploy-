import React from 'react';

interface ContactProps {
  onNavigate: (page: string) => void;
}

const stats = [
  { value: '5+', label: 'Years Legal Education' },
  { value: '10+', label: 'Leadership Roles' },
  { value: '3', label: 'Professional Certifications' },
];

const Contact: React.FC<ContactProps> = ({ onNavigate }) => {
  return (
    <section id="contact" className="py-20 bg-black/10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-6xl font-serif font-bold mb-6">Let's Connect</h2>
            <p className="text-[#f3e9d2]/80 mb-4">
              I'm passionate about leveraging technology to advance legal frameworks and drive digital justice initiatives. With expertise spanning cyber law, AI governance, and digital forensics, I'm ready to contribute to innovative legal policy development.
            </p>
            <p className="text-[#f3e9d2]/80 mb-8">
              Whether you're looking for collaboration on legal-tech projects, seeking expertise in cybercrime investigation, or interested in discussing the future of AI governance, I'd love to connect.
            </p>
            <div className="flex space-x-4 mb-8">
               <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-[#e5987e] border-2 border-[#e5987e] text-[#1a2e2e] font-bold rounded-sm hover:bg-transparent hover:text-[#e5987e] transition-all duration-300"
              >
                Connect on LinkedIn
              </a>
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 bg-transparent border-2 border-[#f3e9d2]/50 text-[#f3e9d2] font-bold rounded-sm hover:bg-[#f3e9d2] hover:text-[#1a2e2e] transition-all duration-300"
              >
                Get In Touch
              </button>
            </div>
            <div className="flex space-x-4 text-[#e5987e]">
              <a href="#" className="hover:underline">View GitHub Profile</a>
              <span>|</span>
              <a href="#" className="hover:underline">LinkedIn</a>
              <span>|</span>
              <a href="#" className="hover:underline" onClick={(e) => { e.preventDefault(); onNavigate('contact'); }}>Email</a>
            </div>
          </div>
          <div className="text-center space-y-8">
            {stats.map((stat, index) => (
              <div key={index}>
                <p className="text-7xl font-serif font-bold text-[#e5987e]">{stat.value}</p>
                <p className="text-xl text-[#f3e9d2]/80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;