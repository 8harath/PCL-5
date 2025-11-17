import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Header } from './components/Header';
import { NavigationAreas } from './components/NavigationAreas';
import { Slide01 } from './slides/Slide01';
import { Slide02 } from './slides/Slide02';
import { Slide03 } from './slides/Slide03';
import { Slide04 } from './slides/Slide04';
import { Slide05 } from './slides/Slide05';
import { Slide06 } from './slides/Slide06';
import { Slide07 } from './slides/Slide07';
import { Slide08 } from './slides/Slide08';
import { Slide09 } from './slides/Slide09';
import { Slide10 } from './slides/Slide10';
import { Slide11 } from './slides/Slide11';
import { Slide12 } from './slides/Slide12';
import { Slide13 } from './slides/Slide13';
import { Slide14 } from './slides/Slide14';
import { Slide15 } from './slides/Slide15';

const slides = [
  Slide01, Slide02, Slide03, Slide04, Slide05,
  Slide06, Slide07, Slide08, Slide09, Slide10,
  Slide11, Slide12, Slide13, Slide14, Slide15,
];

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for next, -1 for previous
  const totalSlides = slides.length;

  const goToNextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const goToPreviousSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNextSlide();
      } else if (event.key === 'ArrowLeft') {
        goToPreviousSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  // Spring animation variants with 3D effects
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0,
      scale: 0.95,
      rotateY: direction > 0 ? 5 : -5,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
    },
    exit: (direction: number) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0,
      scale: 0.95,
      rotateY: direction > 0 ? -5 : 5,
    }),
  };

  const transition = {
    x: {
      type: 'spring' as const,
      stiffness: 300,
      damping: 30,
    },
    opacity: {
      duration: 0.3,
      ease: 'easeInOut' as const,
    },
    scale: {
      duration: 0.3,
      ease: 'easeInOut' as const,
    },
    rotateY: {
      duration: 0.3,
      ease: 'easeInOut' as const,
    },
  };

  return (
    <div className="min-h-screen bg-black p-6">
      {/* Black frame outer container (6px padding) */}
      <div className="min-h-[calc(100vh-48px)] bg-white p-8 overflow-hidden">
        {/* White slide container with 8px internal padding */}
        <Header currentSlide={currentSlide + 1} totalSlides={totalSlides} />

        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={transition}
            style={{ perspective: 1000 }}
          >
            <CurrentSlideComponent />
          </motion.div>
        </AnimatePresence>

        <NavigationAreas onPrevious={goToPreviousSlide} onNext={goToNextSlide} />
      </div>
    </div>
  );
}

export default App;
