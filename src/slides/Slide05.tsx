import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide05: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">WHAT WE SET OUT TO DISCOVER</h2>

        <div className="space-y-6 mt-8">
          <NeoCard>
            <div className="flex gap-6">
              <div className="text-4xl font-bold">[1]</div>
              <div>
                <h3 className="neo-subheading mb-3 uppercase">VERIFIABLE SCARCITY</h3>
                <p className="neo-body">How can we cryptographically prove and maintain digital asset rarity?</p>
              </div>
            </div>
          </NeoCard>

          <NeoCard>
            <div className="flex gap-6">
              <div className="text-4xl font-bold">[2]</div>
              <div>
                <h3 className="neo-subheading mb-3 uppercase">ASSET LENDING</h3>
                <p className="neo-body">What smart contract models enable P2P rental without collateral?</p>
              </div>
            </div>
          </NeoCard>

          <NeoCard>
            <div className="flex gap-6">
              <div className="text-4xl font-bold">[3]</div>
              <div>
                <h3 className="neo-subheading mb-3 uppercase">INTEGRATION</h3>
                <p className="neo-body">How do we integrate blockchain with AAA game performance?</p>
              </div>
            </div>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
