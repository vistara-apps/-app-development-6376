import React from 'react';

const variants = {
  project: 'hover:shadow-lg transform hover:-translate-y-1 cursor-pointer',
  funding: 'border-l-4 border-l-accent',
  profile: 'text-center',
};

export function Card({ 
  children, 
  variant = 'default', 
  className = '',
  onClick,
  ...props 
}) {
  const baseClasses = 'bg-surface rounded-lg shadow-card border border-gray-200 transition-all duration-250';
  const variantClasses = variants[variant] || '';
  
  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-b border-gray-200 ${className}`}>
      {children}
    </div>
  );
}

export function CardContent({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 ${className}`}>
      {children}
    </div>
  );
}

export function CardFooter({ children, className = '' }) {
  return (
    <div className={`px-6 py-4 border-t border-gray-200 ${className}`}>
      {children}
    </div>
  );
}