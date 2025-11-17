import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide12: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">WHAT WE'VE ACCOMPLISHED</h2>

        <div className="space-y-8 mt-8">
          <NeoCard>
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              REVIEW PAPER
            </h3>

            <p className="neo-body font-bold mb-4">STATUS: COMPLETED ✓</p>

            <ul className="space-y-2 neo-body mb-6">
              <li>• 13 pages, IEEE format</li>
              <li>• 38 peer-reviewed references</li>
              <li>• Systematic literature analysis</li>
              <li>• Under journal review</li>
            </ul>

            <div className="border-4 border-black bg-black h-8 relative">
              <div className="absolute left-2 top-1 text-white font-bold">100%</div>
            </div>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              RESEARCH PAPER
            </h3>

            <p className="neo-body font-bold mb-4">STATUS: IN PROGRESS</p>

            <ul className="space-y-2 neo-body mb-6">
              <li>• Comprehensive framework</li>
              <li>• Technical implementation details</li>
              <li>• Final revisions underway</li>
            </ul>

            <div className="border-4 border-black h-8 relative flex">
              <div className="bg-black w-[85%]"></div>
              <div className="absolute left-2 top-1 text-white font-bold">80-90%</div>
            </div>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
