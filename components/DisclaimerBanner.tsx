import React from 'react';

const DisclaimerBanner: React.FC = () => {
  return (
    <div className="bg-gray-900 text-gray-300 text-xs py-2 px-4 text-center border-b border-gray-700">
      <p>
        <strong>DISCLOSURE:</strong> This is an independent Trend Micro support service. We are not affiliated with Trend Micro. 
        <span className="hidden sm:inline"> | Call us 24/7: </span>
        <a href="tel:+15103701986" className="text-white font-bold hover:underline ml-1 sm:hidden">Tap to Call</a>
      </p>
    </div>
  );
};

export default DisclaimerBanner;