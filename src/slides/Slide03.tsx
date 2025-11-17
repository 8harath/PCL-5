import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { Lock, AlertTriangle, User, Ban } from 'lucide-react';

export const Slide03: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-10">
        <div className="neo-box text-center py-6">
          <h2 className="neo-heading text-white">THE CHALLENGE:<br/>CENTRALIZED GAMING ECONOMIES</h2>
        </div>

        <div className="grid grid-cols-2 gap-8 mt-10">
          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <Lock size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">NO TRUE OWNERSHIP</h3>
            <p className="neo-body-bold">Players hold revocable licenses, not assets</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <AlertTriangle size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">SINGLE POINT OF FAILURE</h3>
            <p className="neo-body-bold">Vulnerable to hacks and server shutdowns</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <User size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">DEVELOPER CONTROL</h3>
            <p className="neo-body-bold">Unilateral asset manipulation power</p>
          </NeoCard>

          <NeoCard className="flex flex-col items-center text-center py-8">
            <div className="border-5 border-black p-4 mb-6">
              <Ban size={64} strokeWidth={3} color="#000000" />
            </div>
            <h3 className="neo-subheading mb-4">NO SECONDARY MARKETS</h3>
            <p className="neo-body-bold">Assets trapped in walled gardens</p>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
