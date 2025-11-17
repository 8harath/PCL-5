import React from 'react';
import { SlideContainer } from '../components/SlideContainer';

export const Slide01: React.FC = () => {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center gap-10 text-center">
        <div className="neo-card-brutal w-full py-12">
          <h1 className="neo-title">
            BLOCKCHAIN INTEGRATION<br />IN GAMING ECOSYSTEMS
          </h1>
        </div>

        <div className="neo-box w-full py-8">
          <p className="neo-heading text-white">Research Progress Report</p>
          <p className="neo-subheading mt-3 text-white">Semester 1 → Semester 2</p>
        </div>

        <div className="mt-6 space-y-6">
          <div className="neo-card inline-block px-8 py-6">
            <p className="neo-body-bold uppercase">
              BHARATH K · SURAJ SHENOY · AVANI SINGH<br />
              TANUSHKA JAIN · SWAMY SAMARTHA
            </p>
          </div>

          <p className="neo-body-bold">
            <span className="font-black text-xl">JAIN UNIVERSITY</span><br />
            Computer Science & Engineering<br />
            November 2025
          </p>
        </div>
      </div>
    </SlideContainer>
  );
};
