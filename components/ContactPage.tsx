import React from 'react';
import { EnvelopeIcon, LinkedInIcon, GitHubIcon } from './Icons';

interface ContactPageProps {
  onNavigate: (page: string) => void;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <section className="py-24 pt-40 min-h-screen animate-fade-in">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-6xl font-serif font-bold text-[#f3e9d2] mb-4">
              Get In Touch
            </h1>
            <p className="text-xl text-[#e5987e]">
              I'm open to collaborations, project inquiries, and discussions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 bg-black/10 p-8 sm:p-12 rounded-lg border border-[#f3e9d2]/20">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-serif text-[#e5987e] mb-6">Send a Message</h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#f3e9d2]/80">Your Name</label>
                  <input type="text" id="name" name="name" required className="mt-1 block w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-3 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e]" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#f3e9d2]/80">Your Email</label>
                  <input type="email" id="email" name="email" required className="mt-1 block w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-3 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e]" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-[#f3e9d2]/80">Message</label>
                  <textarea id="message" name="message" rows={5} required className="mt-1 block w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-3 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e]"></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full px-6 py-3 bg-[#e5987e] border-2 border-[#e5987e] text-[#1a2e2e] font-bold rounded-sm hover:bg-transparent hover:text-[#e5987e] transition-all duration-300">
                    Submit Form
                  </button>
                </div>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
               <h2 className="text-3xl font-serif text-[#e5987e] mb-6">Other Ways to Connect</h2>
               <div className="flex items-start">
                    <EnvelopeIcon className="w-7 h-7 text-[#e5987e] mr-4 mt-1 flex-shrink-0" />
                    <div>
                        <h3 className="font-semibold text-[#e5987e]">Email</h3>
                        <a href="mailto:parul.kumar@example.com" className="text-[#f3e9d2]/80 hover:text-[#e5987e] transition-colors">parul.kumar@example.com</a>
                        <p className="text-sm text-[#f3e9d2]/60">For direct inquiries.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <LinkedInIcon className="w-7 h-7 text-[#e5987e] mr-4 mt-1 flex-shrink-0" />
                    <div>
                        <h3 className="font-semibold text-[#e5987e]">LinkedIn</h3>
                        <a href="https://linkedin.com/in/" target="_blank" rel="noopener noreferrer" className="text-[#f3e9d2]/80 hover:text-[#e5987e] transition-colors">linkedin.com/in/parul-kumar</a>
                        <p className="text-sm text-[#f3e9d2]/60">For professional networking.</p>
                    </div>
                </div>
                <div className="flex items-start">
                    <GitHubIcon className="w-7 h-7 text-[#e5987e] mr-4 mt-1 flex-shrink-0" />
                    <div>
                        <h3 className="font-semibold text-[#e5987e]">GitHub</h3>
                        <a href="https://github.com/" target="_blank" rel="noopener noreferrer" className="text-[#f3e9d2]/80 hover:text-[#e5987e] transition-colors">github.com/parul-kumar</a>
                        <p className="text-sm text-[#f3e9d2]/60">For project collaborations.</p>
                    </div>
                </div>
            </div>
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

export default ContactPage;
