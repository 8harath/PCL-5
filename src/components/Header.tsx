import React from 'react';

interface HeaderProps {
  currentSlide: number;
  totalSlides: number;
}

export const Header: React.FC<HeaderProps> = ({ currentSlide, totalSlides }) => {
  return (
    <header className="fixed top-0 left-0 right-0 neo-header p-6 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="font-black text-2xl tracking-tight uppercase">BLOCKCHAIN RESEARCH</div>
        <div className="font-black text-2xl">
          SLIDE {currentSlide.toString().padStart(2, '0')} / {totalSlides.toString().padStart(2, '0')}
        </div>
      </div>
    </header>
  );
};
