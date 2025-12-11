import React from 'react';
import { NavLink } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, ShieldAlert } from 'lucide-react';
import { DISCLAIMER_TEXT, PATHS, PHONE_NUMBER } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-12 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Column 1: Brand & Disclaimer Short */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <ShieldAlert className="text-brand-red" />
              HelpDesk 24/7
            </h3>
            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              We provide expert, independent diagnostic and troubleshooting services for cybersecurity software. 
              Our technicians are available 24/7 to assist with installation, updates, and virus removal.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Linkedin className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">Quick Links</h4>
            <ul className="space-y-2">
              <li><NavLink to={PATHS.HOME} className="text-gray-400 hover:text-brand-red text-sm">Home</NavLink></li>
              <li><NavLink to={PATHS.SERVICES} className="text-gray-400 hover:text-brand-red text-sm">Our Services</NavLink></li>
              <li><NavLink to={PATHS.ABOUT} className="text-gray-400 hover:text-brand-red text-sm">About Us</NavLink></li>
              <li><NavLink to={PATHS.BLOG} className="text-gray-400 hover:text-brand-red text-sm">Latest Blog</NavLink></li>
              <li><NavLink to={PATHS.ADMIN} className="text-gray-400 hover:text-brand-red text-sm">Admin Login</NavLink></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gray-200">Contact Us</h4>
            <p className="text-gray-400 text-sm mb-2">Toll Free 24/7:</p>
            <p className="text-xl font-bold text-brand-red mb-4">{PHONE_NUMBER}</p>
            <p className="text-gray-400 text-sm">
              Available for USA Support.<br />
              Remote Assistance Ready.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="bg-gray-800 p-4 rounded-lg mb-6 border-l-4 border-brand-red">
            <p className="text-xs text-gray-300 leading-relaxed text-justify">
              {DISCLAIMER_TEXT}
            </p>
          </div>
          <p className="text-center text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Independent Support HelpDesk. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;