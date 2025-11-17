import React from 'react';
import { SlideContainer } from '../components/SlideContainer';

export const Slide15: React.FC = () => {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center gap-12 text-center min-h-[60vh]">
        <div className="neo-card-brutal w-full py-16">
          <h1 className="neo-title">THANK YOU</h1>
        </div>

        <div className="neo-box px-12 py-8">
          <p className="neo-heading text-white">Questions & Discussion</p>
        </div>

        <div className="space-y-8 mt-6">
          <div className="neo-card inline-block px-10 py-6">
            <p className="neo-body-bold uppercase">
              BHARATH K · SURAJ SHENOY<br />
              AVANI SINGH · TANUSHKA JAIN<br />
              SWAMY SAMARTHA
            </p>
          </div>

          <div className="neo-box inline-block px-10 py-4">
            <p className="neo-body-bold text-white uppercase">JAIN UNIVERSITY</p>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};
