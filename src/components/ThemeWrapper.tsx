import React from 'react';
import { ThemeStyle } from '../types';

interface ThemeWrapperProps {
  theme?: ThemeStyle | string;
  children: React.ReactNode;
  className?: string;
}

export const ThemeWrapper: React.FC<ThemeWrapperProps> = ({
  theme = 'playful-pastel',
  children,
  className = ''
}) => {
  const getThemeStyles = (t: ThemeStyle | string) => {
    switch (t) {
      case 'vibrant-kids':
        return 'bg-amber-50 text-slate-800 border-amber-200';
      case 'ocean-blue':
        return 'bg-sky-950 text-sky-100 border-sky-800';
      case 'forest-green':
        return 'bg-emerald-950 text-emerald-100 border-emerald-800';
      case 'dark-cosmic':
        return 'bg-slate-950 text-indigo-100 border-indigo-900';
      case 'playful-pastel':
      default:
        return 'bg-indigo-50/60 text-slate-800 border-indigo-100';
    }
  };

  return (
    <div className={`transition-colors duration-300 ${getThemeStyles(theme)} ${className}`}>
      {children}
    </div>
  );
};
