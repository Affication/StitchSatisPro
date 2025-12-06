import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 flex flex-col border-b border-solid border-white/10 bg-background-dark/80 backdrop-blur-sm transition-all">
      <div className="flex items-center justify-between px-4 py-3 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto">
        {/* Logo */}
        <div className="flex items-center gap-4 text-white cursor-pointer select-none">
          <div className="size-6 text-primary">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path clipRule="evenodd" d="M24 4H6V17.3333V30.6667H24V44H42V30.6667V17.3333H24V4Z" fill="currentColor" fillRule="evenodd"></path>
            </svg>
          </div>
          <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">SatisPro</h2>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {['Features', 'Industries', 'Pricing', 'FAQ'].map((item) => (
            <a key={item} className="text-white/80 hover:text-white text-sm font-medium leading-normal transition-colors" href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-4 md:flex">
          <button className="flex min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
            <span className="truncate">Get Started</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-1"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-background-dark border-t border-white/10 absolute w-full left-0 top-full p-4 flex flex-col gap-4 shadow-2xl animate-in fade-in slide-in-from-top-2">
           {['Features', 'Industries', 'Pricing', 'FAQ'].map((item) => (
            <a 
              key={item} 
              className="text-white/80 hover:text-white text-base font-medium py-2 px-2 rounded-md hover:bg-white/5" 
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsMenuOpen(false)}
            >
              {item}
            </a>
          ))}
           <button className="w-full mt-2 cursor-pointer items-center justify-center rounded-lg h-12 bg-primary text-white text-base font-bold hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;