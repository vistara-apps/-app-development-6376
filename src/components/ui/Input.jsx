import React from 'react';

const variants = {
  text: 'text-base',
  textarea: 'text-base resize-vertical min-h-[100px]',
  number: 'text-base',
};

export function Input({ 
  label,
  error,
  variant = 'text', 
  className = '',
  ...props 
}) {
  const Component = variant === 'textarea' ? 'textarea' : 'input';
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors';
  const variantClasses = variants[variant] || '';
  
  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <Component
        className={`${baseClasses} ${variantClasses} ${error ? 'border-red-500' : ''} ${className}`}
        type={variant === 'number' ? 'number' : variant === 'textarea' ? undefined : 'text'}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}