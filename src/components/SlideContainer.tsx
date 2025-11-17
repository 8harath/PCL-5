import React, { type ReactNode } from 'react';

interface SlideContainerProps {
  children: ReactNode;
}

export const SlideContainer: React.FC<SlideContainerProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-white pt-20 pb-8 px-8 flex items-center justify-center">
      <div className="w-full max-w-6xl">
        {children}
      </div>
    </div>
  );
};
