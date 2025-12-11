import React from 'react';
import { 
  AlertOctagon, 
  MonitorX, 
  WifiOff, 
  RefreshCcw, 
  HelpCircle, 
  Activity,
  ShieldAlert,
  ServerCrash
} from 'lucide-react';
import { PHONE_NUMBER } from '../constants';

const Services: React.FC = () => {
  const services = [
    {
      title: "Trend Micro Known Issues",
      desc: "We track the latest bugs and patches. If you are experiencing a known conflict with other software, we have the workaround.",
      icon: ShieldAlert
    },
    {
      title: "Windows 11 Issues",
      desc: "OS upgrades often break security software. We configure settings to ensure seamless operation on Windows 11.",
      icon: MonitorX
    },
    {
      title: "Trend Micro Outage Support",
      desc: "Is it you or them? We verify server status and help you reconnect once services are restored.",
      icon: ServerCrash
    },
    {
      title: "Update Issues",
      desc: "Stuck at 0%? Error codes during update? We manually clear cache and force critical security definitions.",
      icon: RefreshCcw
    },
    {
      title: "Why Won't It Open?",
      desc: "If the interface refuses to load, it could be a background process conflict. We diagnose startup failures.",
      icon: HelpCircle
    },
    {
      title: "VPN Problems",
      desc: "VPN failing to connect or slowing down internet? We optimize settings for speed and security.",
      icon: WifiOff
    },
    {
      title: "General Troubleshooting",
      desc: "Slow performance, false positives, or silent mode errors. Comprehensive diagnostics included.",
      icon: Activity
    },
    {
      title: "Critical Problems",
      desc: "Blue screens or system crashes caused by security drivers? We fix deep system conflicts safely.",
      icon: AlertOctagon
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Support Services</h1>
          <p className="text-gray-600 text-lg">
            Comprehensive solutions for every error message, crash, or glitch. 
            Call <span className="font-bold text-brand-red">{PHONE_NUMBER}</span> for immediate assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-8 border-t-4 border-brand-red hover:shadow-xl transition-shadow">
              <div className="bg-red-50 w-14 h-14 rounded-full flex items-center justify-center mb-6">
                <service.icon className="h-7 w-7 text-brand-red" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-gray-900 rounded-2xl p-8 md:p-16 text-center relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-6">Still having trouble?</h2>
            <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
              Some issues require a professional touch. Don't risk data loss by trying to fix complex registry errors yourself.
            </p>
            <button className="bg-brand-red text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-red-600 transition-colors">
              Get Expert Help: {PHONE_NUMBER}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;