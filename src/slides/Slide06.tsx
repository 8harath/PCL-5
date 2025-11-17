import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { ArrowDown } from 'lucide-react';

export const Slide06: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="neo-heading uppercase">RESEARCH METHODOLOGY</h2>
          <p className="neo-body mt-2">Systematic Literature Review</p>
        </div>

        <div className="flex flex-col items-center gap-4 mt-8">
          <NeoCard className="w-2/3 text-center">
            <h3 className="neo-subheading mb-3 uppercase">SEARCH STRATEGY</h3>
            <p className="neo-body">IEEE · ACM · Springer</p>
            <p className="neo-body">2023-2025</p>
          </NeoCard>

          <ArrowDown size={32} strokeWidth={3} color="#000000" />

          <NeoCard className="w-2/3 text-center">
            <h3 className="neo-subheading mb-3 uppercase">INITIAL SCREENING</h3>
            <p className="neo-body font-bold">127 papers identified</p>
          </NeoCard>

          <ArrowDown size={32} strokeWidth={3} color="#000000" />

          <NeoCard className="w-2/3 text-center">
            <h3 className="neo-subheading mb-3 uppercase">INCLUSION CRITERIA</h3>
            <p className="neo-body">Empirical data</p>
            <p className="neo-body">Technical frameworks</p>
          </NeoCard>

          <ArrowDown size={32} strokeWidth={3} color="#000000" />

          <NeoCard className="w-2/3 text-center">
            <h3 className="neo-subheading mb-3 uppercase">FINAL CORPUS</h3>
            <p className="neo-body font-bold">35 high-impact sources</p>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
