import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { Lock, AlertTriangle, User, Ban } from 'lucide-react';

export const Slide03: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">THE CHALLENGE: CENTRALIZED GAMING ECONOMIES</h2>

        <div className="grid grid-cols-2 gap-6 mt-8">
          <NeoCard className="flex flex-col items-center text-center">
            <Lock size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">NO TRUE OWNERSHIP</h3>
            <p className="neo-body">Players hold revocable licenses, not assets</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center">
            <AlertTriangle size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">SINGLE POINT OF FAILURE</h3>
            <p className="neo-body">Vulnerable to hacks and server shutdowns</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center">
            <User size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">DEVELOPER CONTROL</h3>
            <p className="neo-body">Unilateral asset manipulation power</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center">
            <Ban size={48} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">NO SECONDARY MARKETS</h3>
            <p className="neo-body">Assets trapped in walled gardens</p>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
