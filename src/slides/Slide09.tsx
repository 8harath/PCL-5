import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { ArrowUpDown } from 'lucide-react';

export const Slide09: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="neo-heading uppercase">KEY FINDING #3</h2>
          <p className="neo-subheading mt-2">The CGDE Model: Centralized Gameplay, Decentralized Economy</p>
        </div>

        <div className="flex flex-col items-center gap-4 mt-8">
          <NeoCard className="w-full">
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              OFF-CHAIN (CENTRALIZED SERVER)
            </h3>
            <ul className="space-y-2 neo-body">
              <li>• Real-time gameplay</li>
              <li>• Physics simulation</li>
              <li>• Fast response (&lt;10ms)</li>
            </ul>
          </NeoCard>

          <ArrowUpDown size={48} strokeWidth={3} color="#000000" />

          <NeoCard className="w-full">
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              ON-CHAIN (BLOCKCHAIN)
            </h3>
            <ul className="space-y-2 neo-body">
              <li>• Asset ownership</li>
              <li>• Transaction ledger</li>
              <li>• Economic settlement</li>
            </ul>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
