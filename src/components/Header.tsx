import React from 'react';

interface HeaderProps {
  currentSlide: number;
  totalSlides: number;
}

export const Header: React.FC<HeaderProps> = ({ currentSlide, totalSlides }) => {
  return (
    <>
      {/* Slide counter - top right corner with JetBrains Mono */}
      <div className="slide-counter">
        {currentSlide}/{totalSlides}
      </div>
    </>
  );
};
