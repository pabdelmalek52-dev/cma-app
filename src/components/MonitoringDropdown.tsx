import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface MonitoringOptions {
  priceChanges: boolean;
  statusChanges: boolean;
  daysOnMarketMilestones: boolean;
}

interface MonitoringDropdownProps {
  isMonitored: boolean;
  monitoringOptions: MonitoringOptions;
  onToggleMonitoring: (id: string) => void;
  onUpdateMonitoringOptions: (id: string, options: MonitoringOptions) => void;
  listingId: string;
}

const MonitoringDropdown: React.FC<MonitoringDropdownProps> = ({
  isMonitored,
  monitoringOptions,
  onToggleMonitoring,
  onUpdateMonitoringOptions,
  listingId
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState<'down' | 'up'>('down');
  const [localOptions, setLocalOptions] = useState(monitoringOptions);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const calculateDropdownPosition = useCallback(() => {
    if (isDropdownOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const spaceBelow = viewportHeight - rect.bottom;
      const spaceAbove = rect.top;
      
      // If there's less than 280px below, try to open upward
      setDropdownPosition(spaceBelow < 280 && spaceAbove > 200 ? 'up' : 'down');
    }
  }, [isDropdownOpen]);

  useEffect(() => {
    calculateDropdownPosition();
  }, [calculateDropdownPosition]);

  // Sync local options with props when they change
  useEffect(() => {
    setLocalOptions(monitoringOptions);
  }, [monitoringOptions]);

  useEffect(() => {
    const handleScroll = () => {
      if (isDropdownOpen) {
        calculateDropdownPosition();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current && 
        buttonRef.current && 
        !dropdownRef.current.contains(event.target as Node) &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      window.addEventListener('scroll', handleScroll, { passive: true });
      window.addEventListener('resize', handleScroll, { passive: true });
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isDropdownOpen, calculateDropdownPosition]);

  const handleOptionToggle = (option: keyof MonitoringOptions) => {
    const newOptions = { ...localOptions, [option]: !localOptions[option] };
    
    // Update local state immediately for UI responsiveness
    setLocalOptions(newOptions);
    
    // Check if any option will be enabled after this change
    const hasAnyEnabled = Object.values(newOptions).some(value => value);
    
    // Update parent state
    onUpdateMonitoringOptions(listingId, newOptions);
    
    // Only toggle monitoring state if the overall monitoring state needs to change
    if (hasAnyEnabled && !isMonitored) {
      // Enabling first option - turn on monitoring
      onToggleMonitoring(listingId);
    } else if (!hasAnyEnabled && isMonitored) {
      // Disabling last option - turn off monitoring
      onToggleMonitoring(listingId);
    }
  };

  const activeOptionsCount = Object.values(localOptions).filter(value => value).length;

  const optionLabels = {
    priceChanges: 'Price Changes',
    statusChanges: 'Status Updates',
    daysOnMarketMilestones: 'Time Milestones'
  };

  const optionDescriptions = {
    priceChanges: 'Get notified when price increases or decreases',
    statusChanges: 'Alerts for sold, withdrawn, or back on market',
    daysOnMarketMilestones: 'Alerts at 30, 60, 90+ days on market'
  };

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={(e) => {
          e.stopPropagation();
          e.preventDefault();
          
          // Always allow toggling the dropdown state
          const newState = !isDropdownOpen;
          setIsDropdownOpen(newState);
          
          // Small delay to ensure state is updated
          requestAnimationFrame(() => {
            if (newState && buttonRef.current) {
              calculateDropdownPosition();
            }
          });
        }}
        className={`px-3 py-2 text-xs font-medium rounded transition-colors duration-200 ${
          isMonitored
            ? 'bg-orange-500 text-white hover:bg-orange-600'
            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
        }`}
        title={isMonitored ? `Monitoring ${activeOptionsCount} alerts` : 'Set up monitoring'}
      >
        {isMonitored ? (
          <div className="flex items-center gap-1">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
              <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
            </svg>
            {activeOptionsCount > 0 && (
              <span className="bg-orange-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                {activeOptionsCount}
              </span>
            )}
          </div>
        ) : (
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        )}
      </button>

      <AnimatePresence>
        {isDropdownOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-transparent"
              onClick={(e) => {
                e.stopPropagation();
                setIsDropdownOpen(false);
              }}
            />
            
            {/* Dropdown */}
            <motion.div
              ref={dropdownRef}
              initial={{ opacity: 0, scale: 0.95, y: dropdownPosition === 'down' ? 10 : -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: dropdownPosition === 'down' ? 10 : -10 }}
              transition={{ duration: 0.15 }}
              className={`fixed bg-white rounded-lg shadow-xl border border-gray-200 p-3 w-72 z-[101]`}
              style={(() => {
                if (!buttonRef.current || !isDropdownOpen) return {};
                const rect = buttonRef.current.getBoundingClientRect();
                const viewportHeight = window.innerHeight;
                const dropdownHeight = 280; // Estimated height
                
                let top = rect.bottom + 8;
                let transformOrigin = 'top';
                
                // Check if dropdown would go off bottom of screen
                if (top + dropdownHeight > viewportHeight && rect.top > dropdownHeight) {
                  top = rect.top - dropdownHeight - 8;
                  transformOrigin = 'bottom';
                }
                
                return {
                  top: `${top}px`,
                  right: `${window.innerWidth - rect.right}px`,
                  transformOrigin,
                  maxHeight: '280px',
                  overflow: 'hidden'
                };
              })()}
            >
              <div className="mb-2">
                <div className="text-sm font-medium text-gray-900 mb-1">Monitor This Property</div>
                <div className="text-xs text-gray-500">Choose what you'd like to track</div>
              </div>
              
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {Object.entries(optionLabels).map(([key, label]) => (
                  <div key={key} className="flex items-start gap-2">
                    <label className="flex items-start gap-2 cursor-pointer flex-1">
                      <input
                        type="checkbox"
                        checked={localOptions[key as keyof MonitoringOptions]}
                        onChange={() => handleOptionToggle(key as keyof MonitoringOptions)}
                        className="mt-0.5 h-3 w-3 text-orange-500 focus:ring-orange-500 border-gray-300 rounded"
                      />
                      <div className="flex-1">
                        <div className="text-xs font-medium text-gray-900">{label}</div>
                        <div className="text-xs text-gray-500">{optionDescriptions[key as keyof MonitoringOptions]}</div>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
              
              <div className="mt-3 pt-2 border-t border-gray-100">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">
                    {activeOptionsCount === 0 
                      ? 'No alerts selected' 
                      : `${activeOptionsCount} alert${activeOptionsCount !== 1 ? 's' : ''} active`
                    }
                  </span>
                  {isMonitored && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleMonitoring(listingId);
                        setIsDropdownOpen(false);
                      }}
                      className="text-red-600 hover:text-red-700 font-medium"
                    >
                      Stop All Monitoring
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MonitoringDropdown;