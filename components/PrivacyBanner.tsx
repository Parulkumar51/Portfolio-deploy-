
import React from 'react';

interface PrivacyBannerProps {
  onAccept: () => void;
}

const PrivacyBanner: React.FC<PrivacyBannerProps> = ({ onAccept }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#142424] p-4 z-50 shadow-lg border-t border-[#f3e9d2]/20">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-sm text-[#f3e9d2]/80 text-center md:text-left">
          This website uses cookies to ensure you get the best experience. By continuing to use this site, you agree to our privacy policy and data processing.
        </p>
        <button
          onClick={onAccept}
          className="px-5 py-2 bg-[#e5987e] text-[#1a2e2e] font-bold rounded-sm hover:bg-opacity-80 transition-opacity duration-300 flex-shrink-0"
        >
          Accept & Close
        </button>
      </div>
    </div>
  );
};

export default PrivacyBanner;
