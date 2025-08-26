import React from 'react';
import BrainHouseLogo from './BrainHouseLogo';

interface MarketIQLogoProps {
  variant?: 'default' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const MarketIQLogo: React.FC<MarketIQLogoProps> = ({ 
  variant = 'default', 
  showTagline = false,
  size = 'md'
}) => {
  const sizeClasses = {
    sm: {
      logoSize: 48,
      textSize: 'text-xl',
      taglineSize: 'text-xs',
      gap: 'gap-2'
    },
    md: {
      logoSize: 60,
      textSize: 'text-2xl',
      taglineSize: 'text-xs',
      gap: 'gap-3'
    },
    lg: {
      logoSize: 72,
      textSize: 'text-3xl',
      taglineSize: 'text-sm',
      gap: 'gap-4'
    }
  };

  const config = sizeClasses[size];
  const logoVariant = variant === 'light' ? 'light' : 'gradient';
  const textColor = variant === 'light' ? 'text-white' : 'text-slate-900';
  const taglineColor = variant === 'light' ? 'text-slate-200' : 'text-slate-500';

  return (
    <div className={`flex items-center ${config.gap}`}>
      <BrainHouseLogo size={config.logoSize} variant={logoVariant} />
      <div>
        <div className="flex items-baseline">
          <span className={`${config.textSize} font-bold ${textColor}`}>Market</span>
          <span className={`${config.textSize} font-bold bg-gradient-to-r from-cyan-500 to-teal-500 bg-clip-text text-transparent`}>IQ</span>
        </div>
        {showTagline && (
          <p className={`${config.taglineSize} ${taglineColor} mt-0.5`}>
            Intelligent pricing, instantly
          </p>
        )}
      </div>
    </div>
  );
};

export default MarketIQLogo;