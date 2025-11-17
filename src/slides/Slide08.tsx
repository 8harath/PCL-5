import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide08: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="neo-heading uppercase">KEY FINDING #2</h2>
          <p className="neo-subheading mt-2">EIP-4907: Enabling True NFT Rentals</p>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-8">
          <NeoCard>
            <h3 className="neo-subheading mb-6 uppercase">DEFI LENDING<br />(COLLATERALIZED)</h3>

            <p className="neo-body font-bold mb-3">PROBLEM:</p>
            <ul className="space-y-2 neo-body">
              <li>• Assets locked in escrow</li>
              <li>• Cannot use during loan</li>
              <li>• For capital, not utility</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-6 uppercase">EIP-4907<br />(DELEGATION)</h3>

            <p className="neo-body font-bold mb-3">SOLUTION:</p>
            <ul className="space-y-2 neo-body">
              <li>• Dual roles: Owner + User</li>
              <li>• Temporary delegation</li>
              <li>• Automatic expiration</li>
              <li>• Asset never leaves wallet</li>
            </ul>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
