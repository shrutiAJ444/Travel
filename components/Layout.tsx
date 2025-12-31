
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCMS } from '../services/CMSContext';

const Navbar: React.FC = () => {
  const { state } = useCMS();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const activeLink = (path: string) => location.pathname === path ? 'text-blue-600' : 'text-slate-600 hover:text-blue-500';

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="text-2xl font-bold tracking-tight text-slate-900 serif">
            {state.settings.logoText}
          </Link>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className={`text-sm font-medium transition-colors ${activeLink(link.path)}`}>
                {link.name}
              </Link>
            ))}
            <Link to="/admin" className="text-sm font-medium bg-slate-900 text-white px-4 py-2 rounded-full hover:bg-slate-800 transition-colors">
              Admin
            </Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2 text-slate-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-1">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path} 
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-md"
            >
              {link.name}
            </Link>
          ))}
          <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-blue-600">Admin Dashboard</Link>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  const { state } = useCMS();
  return (
    <footer className="bg-slate-900 text-slate-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-white text-2xl font-bold mb-4 serif">{state.settings.logoText}</h3>
          <p className="text-sm leading-relaxed mb-6">
            Providing world-class travel experiences across the globe. From luxury escapes to rugged adventures, we plan it all.
          </p>
          <div className="flex space-x-4">
            {Object.entries(state.settings.socials).map(([key, value]) => (
              <a key={key} href={value} className="text-slate-400 hover:text-white capitalize transition-colors">
                {key}
              </a>
            ))}
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/destinations" className="hover:text-white">Destinations</Link></li>
            <li><Link to="/about" className="hover:text-white">Our Story</Link></li>
            <li><Link to="/services" className="hover:text-white">Travel Services</Link></li>
            <li><Link to="/contact" className="hover:text-white">Get in Touch</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Contact Info</h4>
          <ul className="space-y-2 text-sm">
            <li>{state.settings.address}</li>
            <li>{state.settings.contactPhone}</li>
            <li>{state.settings.contactEmail}</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Newsletter</h4>
          <p className="text-xs mb-4">Subscribe for travel inspiration and exclusive offers.</p>
          <form className="flex">
            <input type="email" placeholder="Email address" className="bg-slate-800 border-none rounded-l-md px-4 py-2 w-full text-sm focus:ring-1 focus:ring-blue-500" />
            <button className="bg-blue-600 text-white rounded-r-md px-4 py-2 hover:bg-blue-500 transition-colors">Join</button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} {state.settings.siteName}. All rights reserved.
      </div>
    </footer>
  );
};

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen flex flex-col">
    <Navbar />
    <main className="flex-grow">{children}</main>
    <Footer />
  </div>
);
