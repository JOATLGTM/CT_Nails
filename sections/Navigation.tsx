"use client";
import { useState, useEffect } from 'react';
import { navigationConfig } from '../config';

const Navigation = () => {
  if (!navigationConfig.brandName) return null;

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    // Check if it's an external link
    if (href.startsWith('http')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between h-[70px] px-6 md:px-12 lg:px-[170px]">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero');
          }}
          className="font-serif text-2xl tracking-wide"
          style={{ color: isScrolled ? '#000' : '#fff' }}
        >
          {navigationConfig.brandName}
        </a>

        <div className="flex items-center gap-6">
          {/* Book Now Button */}
          <a
            href="https://fresha.com/ctnails"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2 bg-[#8b6d4b] text-white text-sm tracking-widest font-light hover:bg-[#7a5f42] transition-colors"
          >
            Book Now
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
