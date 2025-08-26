import React from 'react';
import { motion } from 'framer-motion';
import MarketIQLogo from './MarketIQLogo';

interface NavigationProps {
  onHomeClick?: () => void;
  showHomeButton?: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ onHomeClick, showHomeButton = false }) => {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <MarketIQLogo size="sm" showTagline={true} />

          <div className="flex items-center gap-4">
            {showHomeButton && (
              <button
                onClick={onHomeClick}
                className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-primary-blue transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
                New Valuation
              </button>
            )}
            
            <div className="hidden md:flex items-center gap-6 text-sm text-gray-600">
              <button className="hover:text-primary-blue transition-colors">Features</button>
              <button className="hover:text-primary-blue transition-colors">Pricing</button>
              <button className="hover:text-primary-blue transition-colors">About</button>
            </div>

            <button className="btn-secondary hidden md:block">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navigation;