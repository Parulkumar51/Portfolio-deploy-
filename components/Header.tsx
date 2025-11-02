import React, { useState, useEffect } from 'react';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const navLinks = [
  { name: 'Home', href: '#home', page: 'home' },
  { name: 'Profile', href: '#profile', page: 'profile' },
  { name: 'Education', href: '#education', page: 'education' },
  { name: 'Skills', href: '#skills', page: 'skills' },
  { name: 'Expertise', href: '#expertise', page: 'expertise' },
  { name: 'Projects', href: '#projects', page: 'projects' },
  { name: 'Contact', href: '#contact', page: 'contact' },
];

const Header: React.FC<HeaderProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    
    // If the target is a different page, navigate
    if (page !== currentPage && page !== 'home') {
      onNavigate(page);
    } else { // If already on the correct page or navigating to home, handle scroll
        if (page === 'home' && currentPage !== 'home') {
            onNavigate('home');
            setTimeout(() => {
                document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        } else if (page === 'home') {
             document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
        } else {
            // If on a subpage and clicking its own link, scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#1a2e2e]/80 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleLinkClick(e, 'home', '#home')} className="flex items-center gap-3 text-2xl font-serif font-bold text-[#f3e9d2] transition-colors hover:text-[#e5987e]">
          <div className="w-10 h-10 bg-[#e5987e] rounded-full flex items-center justify-center text-xl text-[#1a2e2e]">
            PK
          </div>
          <span>Parul Kumar</span>
        </a>
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={(e) => handleLinkClick(e, link.page, link.href)} className="text-lg text-[#f3e9d2] font-light tracking-wider hover:text-[#e5987e] transition-colors duration-300 relative group">
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#e5987e] transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#f3e9d2] focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-[#1a2e2e]/95 backdrop-blur-sm">
          <nav className="flex flex-col items-center space-y-4 py-4">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} onClick={(e) => handleLinkClick(e, link.page, link.href)} className="text-lg text-[#f3e9d2] hover:text-[#e5987e] transition-colors duration-300">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;