import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { Settings, Users, DollarSign, Scale } from 'lucide-react';

export const Slide10: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">BARRIERS TO MAINSTREAM ADOPTION</h2>

        <div className="grid grid-cols-2 gap-6 mt-8">
          <NeoCard>
            <Settings size={40} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">TECHNICAL</h3>
            <ul className="space-y-2 neo-body">
              <li>• Blockchain scalability (15 TPS limit)</li>
              <li>• High gas fees</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <Users size={40} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">USER EXPERIENCE</h3>
            <ul className="space-y-2 neo-body">
              <li>• Complex wallet setup</li>
              <li>• Confusing terminology</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <DollarSign size={40} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">ECONOMIC</h3>
            <ul className="space-y-2 neo-body">
              <li>• P2E sustainability</li>
              <li>• Market manipulation</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <Scale size={40} strokeWidth={2} color="#000000" className="mb-4" />
            <h3 className="neo-subheading mb-4 uppercase">LEGAL</h3>
            <ul className="space-y-2 neo-body">
              <li>• IP ownership ambiguity</li>
              <li>• Gambling regulation</li>
            </ul>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
