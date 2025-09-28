import React from 'react';
import { User } from 'lucide-react';

const sizes = {
  small: 'w-8 h-8',
  medium: 'w-12 h-12',
  large: 'w-16 h-16',
};

export function Avatar({ 
  src, 
  alt, 
  size = 'medium', 
  className = '' 
}) {
  const sizeClasses = sizes[size];
  
  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${sizeClasses} rounded-full object-cover ${className}`}
      />
    );
  }
  
  return (
    <div className={`${sizeClasses} rounded-full bg-gray-200 flex items-center justify-center ${className}`}>
      <User className="w-1/2 h-1/2 text-gray-500" />
    </div>
  );
}