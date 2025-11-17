import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide05: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-10">
        <div className="neo-box text-center py-6">
          <h2 className="neo-heading text-white">WHAT WE SET OUT TO DISCOVER</h2>
        </div>

        <div className="space-y-8 mt-10">
          <NeoCard className="neo-shadow-lg">
            <div className="flex gap-8 items-start">
              <div className="neo-box px-6 py-4 flex-shrink-0">
                <div className="text-5xl font-black text-white">1</div>
              </div>
              <div>
                <h3 className="neo-subheading mb-4">VERIFIABLE SCARCITY</h3>
                <p className="neo-body-bold">How can we cryptographically prove and maintain digital asset rarity?</p>
              </div>
            </div>
          </NeoCard>

          <NeoCard className="neo-shadow-lg">
            <div className="flex gap-8 items-start">
              <div className="neo-box px-6 py-4 flex-shrink-0">
                <div className="text-5xl font-black text-white">2</div>
              </div>
              <div>
                <h3 className="neo-subheading mb-4">ASSET LENDING</h3>
                <p className="neo-body-bold">What smart contract models enable P2P rental without collateral?</p>
              </div>
            </div>
          </NeoCard>

          <NeoCard className="neo-shadow-lg">
            <div className="flex gap-8 items-start">
              <div className="neo-box px-6 py-4 flex-shrink-0">
                <div className="text-5xl font-black text-white">3</div>
              </div>
              <div>
                <h3 className="neo-subheading mb-4">INTEGRATION</h3>
                <p className="neo-body-bold">How do we integrate blockchain with AAA game performance?</p>
              </div>
            </div>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
