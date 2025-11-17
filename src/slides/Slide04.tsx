import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { Key, Network, ArrowLeftRight, CheckCircle } from 'lucide-react';

export const Slide04: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">BLOCKCHAIN: THE GAME CHANGER</h2>

        <div className="grid grid-cols-2 gap-6 mt-8">
          <NeoCard className="flex flex-col items-center text-center">
            <Key size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">TRUE OWNERSHIP</h3>
            <p className="neo-body">NFTs provide cryptographic proof of asset ownership</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center">
            <Network size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">DECENTRALIZATION</h3>
            <p className="neo-body">Distributed ledger eliminates single points of failure</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center">
            <ArrowLeftRight size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">OPEN MARKETS</h3>
            <p className="neo-body">Peer-to-peer trading and asset lending</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center">
            <CheckCircle size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">TRANSPARENCY</h3>
            <p className="neo-body">Verifiable scarcity and provenance</p>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
