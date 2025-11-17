import React from 'react';

interface NavigationAreasProps {
  onPrevious: () => void;
  onNext: () => void;
}

export const NavigationAreas: React.FC<NavigationAreasProps> = ({ onPrevious, onNext }) => {
  return (
    <>
      {/* Left click area */}
      <div
        onClick={onPrevious}
        className="fixed left-0 top-0 bottom-0 w-1/4 cursor-pointer z-40"
        aria-label="Previous slide"
      />

      {/* Right click area */}
      <div
        onClick={onNext}
        className="fixed right-0 top-0 bottom-0 w-1/4 cursor-pointer z-40"
        aria-label="Next slide"
      />
    </>
  );
};
