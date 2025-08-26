import React from 'react';
import Navigation from './Navigation';

const GuidedMode: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation showHomeButton={true} onHomeClick={() => window.location.href = '/'} />
      <div className="flex items-center justify-center" style={{height: 'calc(100vh - 80px)'}}>
        <div className="text-center">
          <h1 className="text-4xl font-display font-bold text-gray-900 mb-4">
            Guided Mode
          </h1>
          <p className="text-gray-600 mb-8">
            Step-by-step property valuation wizard (Coming Soon)
          </p>
          <a href="/" className="btn-primary">
            ← Back to Smart Mode
          </a>
        </div>
      </div>
    </div>
  );
};

export default GuidedMode;