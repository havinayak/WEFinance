import React from 'react';

const Card = ({ children, className = '', hover = false, glow = '', ...props }) => {
  return (
    <div
      className={`
        glass-panel rounded-2xl p-6
        ${hover ? 'card-hover cursor-pointer' : ''}
        ${glow === 'brand' ? 'hover:glow-brand' : ''}
        ${glow === 'accent' ? 'hover:glow-accent' : ''}
        ${glow === 'emerald' ? 'hover:glow-emerald' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
