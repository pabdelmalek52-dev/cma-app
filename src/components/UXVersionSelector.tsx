import React, { useState } from 'react';

type UXVersion = 'modal' | 'sidePanel';

interface UXVersionSelectorProps {
  currentVersion: UXVersion;
  onVersionChange: (version: UXVersion) => void;
}

const UXVersionSelector: React.FC<UXVersionSelectorProps> = ({
  currentVersion,
  onVersionChange
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const versions = [
    { id: 'modal' as UXVersion, label: 'Modal', description: 'Overlay popup', icon: '⬆️' },
    { id: 'sidePanel' as UXVersion, label: 'Side Panel', description: 'Slides from right', icon: '➡️' }
  ];

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="fixed top-4 right-4 z-50 bg-primary-blue text-white rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-primary-blue/90 transition-colors duration-200"
        title="UX Test Mode"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
        </svg>
      </button>
    );
  }

  return (
    <div className="fixed top-4 right-4 z-50 bg-white rounded-lg shadow-lg border border-gray-200 p-3 min-w-48">
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs font-semibold text-gray-700">UX Test Mode</div>
        <button
          onClick={() => setIsExpanded(false)}
          className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div className="space-y-2">
        {versions.map((version) => (
          <button
            key={version.id}
            onClick={() => onVersionChange(version.id)}
            className={`
              w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 flex items-center gap-2
              ${currentVersion === version.id
                ? 'bg-primary-blue text-white'
                : 'text-gray-700 hover:bg-gray-100'
              }
            `}
          >
            <span className="text-base">{version.icon}</span>
            <div className="flex-1">
              <div className="font-medium">{version.label}</div>
              <div className={`text-xs ${currentVersion === version.id ? 'text-white/80' : 'text-gray-500'}`}>
                {version.description}
              </div>
            </div>
            {currentVersion === version.id && (
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-3 pt-2 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          Compare UX patterns
        </div>
      </div>
    </div>
  );
};

export default UXVersionSelector;