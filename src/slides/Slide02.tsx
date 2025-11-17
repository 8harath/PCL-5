import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide02: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-10">
        <div className="neo-box text-center py-6">
          <h2 className="neo-heading text-white">OUR RESEARCH JOURNEY</h2>
        </div>

        <div className="grid grid-cols-2 gap-10 mt-10">
          <NeoCard className="neo-shadow-lg">
            <div className="border-b-5 border-black pb-4 mb-6">
              <h3 className="neo-subheading">SEMESTER 1<br />(PREVIOUS)</h3>
            </div>
            <ul className="space-y-4 neo-body-bold">
              <li>• Initial exploration</li>
              <li>• Literature collection</li>
              <li>• Concept ideation</li>
              <li>• Framework planning</li>
            </ul>
          </NeoCard>

          <div className="neo-box">
            <div className="border-b-5 border-white pb-4 mb-6">
              <h3 className="neo-subheading text-white">SEMESTER 2<br />(CURRENT)</h3>
            </div>
            <ul className="space-y-4 neo-body-bold text-white">
              <li>✓ Review paper completed</li>
              <li>✓ Under journal submission</li>
              <li>✓ Research paper 80-90%</li>
              <li>→ Publication in progress</li>
            </ul>
          </div>
        </div>
      </div>
    </SlideContainer>
  );
};
