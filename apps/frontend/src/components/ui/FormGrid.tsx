import React from 'react';

interface FormGridProps {
  children: React.ReactNode;
  className?: string;
}

export function FormGrid({ children, className = '' }: FormGridProps) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 ${className}`}>
      {children}
    </div>
  );
}

