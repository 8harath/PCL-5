import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide11: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">WHERE MORE RESEARCH IS NEEDED</h2>

        <div className="space-y-6 mt-8">
          <NeoCard>
            <h3 className="neo-subheading mb-3 uppercase">GAP 1: TECHNICAL INTEGRATION</h3>
            <p className="neo-body">Standardized APIs for blockchain-game server communication</p>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-3 uppercase">GAP 2: ECONOMIC MODELS</h3>
            <p className="neo-body">Prescriptive rarity frameworks that prevent manipulation</p>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-3 uppercase">GAP 3: LEGAL FRAMEWORKS</h3>
            <p className="neo-body">Clear distinction between utility assets vs. securities</p>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-3 uppercase">GAP 4: UX INFRASTRUCTURE</h3>
            <p className="neo-body">Hybrid custodial wallets (Web2 UX + Web3 ownership)</p>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
