
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/20 py-8">
      <div className="container mx-auto px-6 text-center text-[#f3e9d2]/60">
        <p>&copy; {new Date().getFullYear()} Parul Kumar. All Rights Reserved.</p>
        <p className="text-sm mt-2">Designed & Built with passion.</p>
      </div>
    </footer>
  );
};

export default Footer;
