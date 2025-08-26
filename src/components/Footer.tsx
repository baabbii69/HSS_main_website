import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { companyInfo } from '../data';

const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-zinc-900/50 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/hss.png"
                alt="HSS Logo"
                className="h-16 w-auto"
              />
              <span className="text-lg font-semibold tracking-tight">{companyInfo.name}</span>
            </div>
            <p className="text-sm text-zinc-400 mt-3">
              Building reliable, secure, and scalable solutions—shaped by integrity and innovation.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="text-zinc-400 hover:text-white">Services</a></li>
              <li><a href="#products" className="text-zinc-400 hover:text-white">Products</a></li>
              <li><a href="#process" className="text-zinc-400 hover:text-white">Process</a></li>
              <li><a href="#why-us" className="text-zinc-400 hover:text-white">Why Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="text-zinc-400 hover:text-white">About</a></li>
              <li><a href="#contact" className="text-zinc-400 hover:text-white">Contact</a></li>
              <li>
                <a
                  href={companyInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white"
                >
                  Website
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Get in touch</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" strokeWidth={1.5} />
                <a href={`tel:${companyInfo.phone}`} className="text-zinc-400 hover:text-white">
                  {companyInfo.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" strokeWidth={1.5} />
                <a href={`mailto:${companyInfo.email}`} className="text-zinc-400 hover:text-white">
                  {companyInfo.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" strokeWidth={1.5} />
                <span className="text-zinc-400">Adama, Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">© 2024 {companyInfo.name}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a href="#" className="text-zinc-400 hover:text-white text-sm">Privacy</a>
            <a href="#" className="text-zinc-400 hover:text-white text-sm">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
