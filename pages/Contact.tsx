import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-6">Get In Touch</h1>
            <p className="text-gray-600 mb-8 text-lg">
              We are available 24 hours a day, 7 days a week to assist you with any Trend Micro related issues.
            </p>

            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <Phone className="h-6 w-6 text-brand-red" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Phone Support</h3>
                  <p className="mt-1 text-gray-600">Toll-Free USA: <span className="font-bold text-gray-900">{PHONE_NUMBER}</span></p>
                  <p className="text-sm text-gray-500">Wait time: Less than 1 minute</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <Mail className="h-6 w-6 text-brand-red" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Email</h3>
                  <p className="mt-1 text-gray-600">support@trendmicro-helpdesk-15103701986.com</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <MapPin className="h-6 w-6 text-brand-red" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Main Office</h3>
                  <p className="mt-1 text-gray-600">
                    Technician Hub<br />
                    San Francisco Bay Area, CA<br />
                    USA
                  </p>
                </div>
              </div>
            </div>

            {/* Mock Map */}
            <div className="mt-8 h-64 bg-gray-300 rounded-lg overflow-hidden relative">
               <img 
                src="https://picsum.photos/600/300?grayscale&blur=1" 
                alt="Map Location" 
                className="w-full h-full object-cover opacity-70"
               />
               <div className="absolute inset-0 flex items-center justify-center">
                 <span className="bg-white px-4 py-2 rounded shadow text-gray-800 font-bold">Serving USA Nationwide</span>
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                <input type="text" id="name" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-red focus:border-brand-red" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
                <input type="email" id="email" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-red focus:border-brand-red" placeholder="john@example.com" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input type="tel" id="phone" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-red focus:border-brand-red" placeholder="(555) 123-4567" />
              </div>
              <div>
                <label htmlFor="issue" className="block text-sm font-medium text-gray-700">Issue Type</label>
                <select id="issue" className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-red focus:border-brand-red">
                  <option>Installation Problem</option>
                  <option>Update Error</option>
                  <option>Virus Removal</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" rows={4} className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-3 border focus:ring-brand-red focus:border-brand-red" placeholder="Describe your problem..."></textarea>
              </div>
              <button type="submit" className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-red hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-red">
                Submit Request
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;