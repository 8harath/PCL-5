import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide01: React.FC = () => {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center gap-8 text-center">
        <NeoCard className="w-full">
          <h1 className="neo-title uppercase">
            BLOCKCHAIN INTEGRATION<br />IN GAMING ECOSYSTEMS
          </h1>
        </NeoCard>

        <NeoCard className="w-full">
          <p className="neo-heading">Research Progress Report</p>
          <p className="neo-subheading mt-2">Semester 1 → Semester 2</p>
        </NeoCard>

        <div className="mt-8 space-y-4">
          <p className="neo-body font-bold">
            BHARATH K · SURAJ SHENOY · AVANI SINGH<br />
            TANUSHKA JAIN · SWAMY SAMARTHA
          </p>

          <p className="neo-body mt-6">
            <span className="font-bold">JAIN UNIVERSITY</span><br />
            Computer Science & Engineering<br />
            November 2025
          </p>
        </div>
      </div>
    </SlideContainer>
  );
};
