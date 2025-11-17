import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide15: React.FC = () => {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center gap-12 text-center min-h-[60vh]">
        <NeoCard className="w-2/3">
          <h1 className="neo-title uppercase">THANK YOU</h1>
        </NeoCard>

        <p className="neo-heading">Questions & Discussion</p>

        <div className="space-y-6 mt-8">
          <p className="neo-body font-bold">
            BHARATH K · SURAJ SHENOY<br />
            AVANI SINGH · TANUSHKA JAIN<br />
            SWAMY SAMARTHA
          </p>

          <p className="neo-body">
            <span className="font-bold">JAIN UNIVERSITY</span>
          </p>
        </div>
      </div>
    </SlideContainer>
  );
};
