import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { Key, Network, ArrowLeftRight, CheckCircle } from 'lucide-react';

export const Slide04: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-10">
        <div className="neo-box text-center py-6">
          <h2 className="neo-heading text-white">BLOCKCHAIN:<br/>THE GAME CHANGER</h2>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-10">
          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <Key size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">TRUE OWNERSHIP</h3>
            <p className="neo-body-bold">NFTs provide cryptographic proof of asset ownership</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <Network size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">DECENTRALIZATION</h3>
            <p className="neo-body-bold">Distributed ledger eliminates single points of failure</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <ArrowLeftRight size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">OPEN MARKETS</h3>
            <p className="neo-body-bold">Peer-to-peer trading and asset lending</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <CheckCircle size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">TRANSPARENCY</h3>
            <p className="neo-body-bold">Verifiable scarcity and provenance</p>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
