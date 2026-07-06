import React from 'react';

const variants = {
  success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  danger: 'bg-red-500/10 text-red-400 border border-red-500/20',
  info: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  premium: 'bg-gradient-to-r from-brand-500/10 to-accent-500/10 text-brand-300 border border-brand-500/20',
  neutral: 'bg-slate-500/10 text-slate-400 border border-slate-500/20',
  purple: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
};

const Badge = ({ children, variant = 'info', className = '', ...props }) => {
  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full
        text-xs font-semibold whitespace-nowrap
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
