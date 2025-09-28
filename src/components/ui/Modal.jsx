import React from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

const variants = {
  confirmation: 'max-w-md',
  details: 'max-w-2xl',
};

export function Modal({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  variant = 'details',
  className = '' 
}) {
  if (!isOpen) return null;

  const variantClasses = variants[variant] || 'max-w-lg';

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="fixed inset-0 bg-black bg-opacity-50 transition-opacity" onClick={onClose} />
        
        <div className={`relative bg-surface rounded-lg shadow-modal w-full ${variantClasses} ${className} animate-slide-up`}>
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
            <Button variant="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="p-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}