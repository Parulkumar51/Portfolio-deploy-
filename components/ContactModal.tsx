
import React from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-[#1a2e2e] border border-[#f3e9d2]/20 rounded-lg shadow-xl p-8 w-full max-w-lg relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-[#f3e9d2]/70 hover:text-[#e5987e] transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <h2 className="text-3xl font-serif font-bold text-[#e5987e] mb-6">Contact Me</h2>
        <form className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-[#f3e9d2]/80">Name</label>
            <input type="text" id="name" name="name" className="mt-1 block w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-2 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e]" />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#f3e9d2]/80">Email</label>
            <input type="email" id="email" name="email" className="mt-1 block w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-2 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e]" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-[#f3e9d2]/80">Message</label>
            <textarea id="message" name="message" rows={4} className="mt-1 block w-full bg-[#1a2e2e] border border-[#f3e9d2]/30 rounded-md p-2 text-[#f3e9d2] focus:ring-[#e5987e] focus:border-[#e5987e]"></textarea>
          </div>
          <div>
            <button type="submit" className="w-full px-6 py-3 bg-[#e5987e] border-2 border-[#e5987e] text-[#1a2e2e] font-bold rounded-sm hover:bg-transparent hover:text-[#e5987e] transition-all duration-300">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactModal;
