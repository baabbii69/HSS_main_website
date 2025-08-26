import React, { useState } from "react";
import { CalendarPlus, Menu, X } from "lucide-react";
import { companyInfo } from "../data";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/75 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img 
            src="/images/hss.png" 
            alt="HSS Logo" 
            className="h-20 w-auto"
          />
          <span className="text-lg font-semibold tracking-tight">
            {companyInfo.name}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#hero" className="text-sm font-medium text-zinc-300 hover:text-white transition">
            Home
          </a>
          <button 
            onClick={() => (window as any).navigateTo?.('about')}
            className="text-sm font-medium text-zinc-300 hover:text-white transition bg-transparent border-none cursor-pointer"
          >
            About Us
          </button>
          <button 
            onClick={() => (window as any).navigateTo?.('services')}
            className="text-sm font-medium text-zinc-300 hover:text-white transition bg-transparent border-none cursor-pointer"
          >
            Services
          </button>
          <a href="#products" className="text-sm font-medium text-zinc-300 hover:text-white transition">
            Products
          </a>
          <a href="#contact" className="text-sm font-medium text-zinc-300 hover:text-white transition">
            Contact
          </a>
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <a
            href={companyInfo.website}
            className="text-sm font-medium text-zinc-300 hover:text-white transition"
            target="_blank"
            rel="noopener noreferrer"
          >
            hawisoftware.com
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium px-4 py-2 backdrop-blur"
          >
            <CalendarPlus className="w-4 h-4" strokeWidth={1.5} />
            Request a Meeting
          </a>
        </div>

        <button
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? (
            <X className="w-5 h-5" strokeWidth={1.5} />
          ) : (
            <Menu className="w-5 h-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10">
          <nav className="px-4 py-6 space-y-4">
            <a
              href="#hero"
              className="block text-sm font-medium text-zinc-400 hover:text-white transition"
            >
              Home
            </a>
            <button
              onClick={() => (window as any).navigateTo?.('about')}
              className="block w-full text-left text-sm font-medium text-zinc-400 hover:text-white transition bg-transparent border-none cursor-pointer"
            >
              About Us
            </button>
            <button
              onClick={() => (window as any).navigateTo?.('services')}
              className="block w-full text-left text-sm font-medium text-zinc-400 hover:text-white transition bg-transparent border-none cursor-pointer"
            >
              Services
            </button>
            <a
              href="#products"
              className="block text-sm font-medium text-zinc-400 hover:text-white transition"
            >
              Products
            </a>
            <a
              href="#contact"
              className="block text-sm font-medium text-zinc-400 hover:text-white transition"
            >
              Contact
            </a>
            <div className="pt-4 border-t border-white/10">
              <a
                href={companyInfo.website}
                className="block text-sm font-medium text-zinc-300 hover:text-white transition mb-3"
                target="_blank"
                rel="noopener noreferrer"
              >
                hawisoftware.com
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 text-sm font-medium px-4 py-2 backdrop-blur"
              >
                <CalendarPlus className="w-4 h-4" strokeWidth={1.5} />
                Request a Meeting
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
