import React from 'react';
import { Loader2 } from 'lucide-react';

const sizes = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-10 w-10',
  xl: 'h-16 w-16',
};

const Spinner = ({ size = 'md', className = '' }) => {
  return (
    <Loader2 className={`animate-spin text-brand-400 ${sizes[size]} ${className}`} />
  );
};

export default Spinner;
