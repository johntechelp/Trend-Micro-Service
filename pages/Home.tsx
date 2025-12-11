import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Smartphone, Settings, AlertTriangle, PhoneCall } from 'lucide-react';
import { PHONE_NUMBER, PHONE_NUMBER_CLEAN, PATHS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Customer Care Center" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 py-24 sm:py-32 flex flex-col justify-center h-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
              Expert Support for <br />
              <span className="text-brand-red">Trend Micro Issues</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
              Facing update errors, Windows 11 compatibility issues, or VPN problems? 
              Our independent technicians are available 24/7 to resolve your security software concerns instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href={`tel:${PHONE_NUMBER_CLEAN}`} 
                className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-brand-red hover:bg-red-700 shadow-lg transition-all transform hover:-translate-y-1"
              >
                <PhoneCall className="mr-2 h-6 w-6" />
                Call {PHONE_NUMBER}
              </a>
              <Link 
                to={PATHS.SERVICES}
                className="inline-flex justify-center items-center px-8 py-4 border border-white text-lg font-medium rounded-md text-white hover:bg-white hover:text-gray-900 transition-all"
              >
                View Services
              </Link>
            </div>
            <p className="mt-4 text-xs text-gray-400 uppercase tracking-widest">
              Independent Third-Party Support Service
            </p>
          </div>
        </div>
      </section>

      {/* Common Issues Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Common Issues We Resolve</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We specialize in troubleshooting the most frustrating technical glitches users face daily.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Settings, title: "Installation Errors", desc: "Stuck installations or reinstall loops fixed remotely." },
              { icon: AlertTriangle, title: "Update Failures", desc: "Fixing 'Update Unsuccessful' errors immediately." },
              { icon: Shield, title: "Virus Removal", desc: "Deep scanning when automated tools fail." },
              { icon: Smartphone, title: "Windows 11 Issues", desc: "Compatibility fixes for the latest OS updates." },
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                <item.icon className="h-10 w-10 text-brand-red mb-4" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Band */}
      <section className="bg-brand-red py-12">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Why won't Trend Micro open? We have the answer.
          </h2>
          <p className="text-red-100 mb-8 text-lg">
            Don't leave your computer unprotected. Get instant help now.
          </p>
          <a href={`tel:${PHONE_NUMBER_CLEAN}`} className="bg-white text-brand-red px-8 py-3 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors inline-block">
            Call Tech Support: {PHONE_NUMBER}
          </a>
        </div>
      </section>
    </div>
  );
};

export default Home;