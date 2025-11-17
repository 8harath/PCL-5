import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide14: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">MOVING FORWARD: OUR ACTION PLAN</h2>

        <div className="space-y-6 mt-8">
          <NeoCard>
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              IMMEDIATE (NEXT 2-4 WEEKS)
            </h3>
            <ul className="space-y-2 neo-body">
              <li>• Finalize research paper content</li>
              <li>• Implement proof-of-concept prototype</li>
              <li>• Prepare conference presentation</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              SHORT-TERM (2-3 MONTHS)
            </h3>
            <ul className="space-y-2 neo-body">
              <li>• Address journal review feedback</li>
              <li>• Submit to target conferences</li>
              <li>• Expand experimental validation</li>
            </ul>
          </NeoCard>

          <NeoCard>
            <h3 className="neo-subheading mb-4 uppercase border-b-4 border-black pb-3">
              LONG-TERM (3-6 MONTHS)
            </h3>
            <ul className="space-y-2 neo-body">
              <li>• Publish findings</li>
              <li>• Contribute to open-source</li>
              <li>• Explore industry collaborations</li>
            </ul>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
