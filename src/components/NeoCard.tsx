import React, { type ReactNode } from 'react';

interface NeoCardProps {
  children: ReactNode;
  className?: string;
  shadow?: boolean;
}

export const NeoCard: React.FC<NeoCardProps> = ({ children, className = '', shadow = false }) => {
  return (
    <div className={`neo-card ${shadow ? 'neo-shadow' : ''} ${className}`}>
      {children}
    </div>
  );
};
