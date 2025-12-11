import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { PATHS, PHONE_NUMBER, PHONE_NUMBER_CLEAN } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', path: PATHS.HOME },
    { label: 'About', path: PATHS.ABOUT },
    { label: 'Services', path: PATHS.SERVICES },
    { label: 'Blog', path: PATHS.BLOG },
    { label: 'Contact', path: PATHS.CONTACT },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <NavLink to={PATHS.HOME} className="flex items-center gap-2">
              <ShieldCheck className="h-8 w-8 text-brand-red" />
              <div className="flex flex-col">
                <span className="font-bold text-xl tracking-tight text-gray-900">Support HelpDesk</span>
                <span className="text-xs text-gray-500 uppercase tracking-wide">Independent Service</span>
              </div>
            </NavLink>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-brand-red' : 'text-gray-700 hover:text-brand-red'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
            <a
              href={`tel:${PHONE_NUMBER_CLEAN}`}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-brand-red hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all"
            >
              <Phone className="h-4 w-4 mr-2" />
              {PHONE_NUMBER}
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-base font-medium ${
                    isActive
                      ? 'bg-red-50 text-brand-red'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`tel:${PHONE_NUMBER_CLEAN}`}
              className="block w-full text-center mt-4 px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-red hover:bg-red-700"
            >
              Call Now: {PHONE_NUMBER}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;