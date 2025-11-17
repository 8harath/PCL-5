import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide02: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">OUR RESEARCH JOURNEY</h2>

        <div className="grid grid-cols-2 gap-8 mt-8">
          <NeoCard>
            <h3 className="neo-subheading mb-6 uppercase">SEMESTER 1<br />(PREVIOUS)</h3>
            <ul className="space-y-3 neo-body">
              <li>• Initial exploration</li>
              <li>• Literature collection</li>
              <li>• Concept ideation</li>
              <li>• Framework planning</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-6 uppercase">SEMESTER 2<br />(CURRENT)</h3>
            <ul className="space-y-3 neo-body">
              <li>✓ Review paper completed</li>
              <li>✓ Under journal submission</li>
              <li>✓ Research paper 80-90%</li>
              <li>→ Publication in progress</li>
            </ul>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
