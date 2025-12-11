import React from 'react';
import { CheckCircle, Users, Clock } from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

const About: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">About Our Independent Support</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            We are a dedicated team of certified technicians providing third-party support for Trend Micro users across the USA. Our mission is to minimize downtime and ensure your digital security is always active.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img 
              src="https://picsum.photos/800/600?random=10" 
              alt="Tech Support Team" 
              className="rounded-lg shadow-xl w-full"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Us?</h2>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <Clock className="h-6 w-6 text-brand-red" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">24/7 Availability</h3>
                  <p className="mt-2 text-gray-600">Cyber threats don't sleep, and neither do we. Call us anytime, day or night.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <Users className="h-6 w-6 text-brand-red" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">Expert Technicians</h3>
                  <p className="mt-2 text-gray-600">Our team is trained specifically on Trend Micro known issues, specifically for Windows 10 and 11 environments.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="flex-shrink-0">
                  <CheckCircle className="h-6 w-6 text-brand-red" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900">High Resolution Rate</h3>
                  <p className="mt-2 text-gray-600">98% of software conflicts and update errors are resolved on the first call.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 text-center border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Need Help Now?</h3>
          <p className="text-gray-600 mb-8">
            Don't struggle with technical jargon. Let us handle the heavy lifting.
          </p>
          <p className="text-3xl font-bold text-brand-red">{PHONE_NUMBER}</p>
        </div>
      </div>
    </div>
  );
};

export default About;