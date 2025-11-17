import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide12: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-10">
        <div className="neo-box text-center py-6">
          <h2 className="neo-heading text-white">WHAT WE'VE ACCOMPLISHED</h2>
        </div>

        <div className="space-y-10 mt-10">
          <NeoCard className="neo-shadow-lg">
            <div className="neo-box mb-6 py-4 px-6">
              <h3 className="neo-subheading text-white">REVIEW PAPER</h3>
            </div>

            <div className="mb-6 border-5 border-black p-4">
              <p className="neo-body-bold uppercase">STATUS: COMPLETED ✓</p>
            </div>

            <ul className="space-y-3 neo-body-bold mb-8">
              <li>• 13 pages, IEEE format</li>
              <li>• 38 peer-reviewed references</li>
              <li>• Systematic literature analysis</li>
              <li>• Under journal review</li>
            </ul>

            <div className="border-5 border-black bg-black h-14 relative neo-shadow">
              <div className="absolute left-4 top-3 text-white font-black text-2xl">100%</div>
            </div>
          </NeoCard>

          <NeoCard className="neo-shadow-lg">
            <div className="neo-box mb-6 py-4 px-6">
              <h3 className="neo-subheading text-white">RESEARCH PAPER</h3>
            </div>

            <div className="mb-6 border-5 border-black p-4">
              <p className="neo-body-bold uppercase">STATUS: IN PROGRESS →</p>
            </div>

            <ul className="space-y-3 neo-body-bold mb-8">
              <li>• Comprehensive framework</li>
              <li>• Technical implementation details</li>
              <li>• Final revisions underway</li>
            </ul>

            <div className="border-5 border-black h-14 relative flex neo-shadow">
              <div className="bg-black w-[85%]"></div>
              <div className="absolute left-4 top-3 text-white font-black text-2xl">80-90%</div>
            </div>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
