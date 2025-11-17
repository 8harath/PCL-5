import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';
import { ArrowDown } from 'lucide-react';

export const Slide13: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <h2 className="neo-heading uppercase text-center">PUBLICATION ROADMAP</h2>

        <div className="flex flex-col items-center gap-4 mt-8">
          <div className="text-center">
            <p className="neo-subheading uppercase">CURRENT → Q1 2026</p>
          </div>

          <NeoCard className="w-full">
            <ul className="space-y-3 neo-body">
              <li>✓ Review paper submitted to UGC CARE journals</li>
              <li>→ Awaiting peer review feedback</li>
            </ul>
          </NeoCard>

          <ArrowDown size={32} strokeWidth={3} color="#000000" />

          <div className="text-center">
            <p className="neo-subheading uppercase">Q1 → Q2 2026</p>
          </div>

          <NeoCard className="w-full">
            <ul className="space-y-3 neo-body">
              <li>→ Complete research paper (final 10-20%)</li>
              <li>→ Target: IEEE/ACM conferences</li>
              <li>→ Explore Springer journal submissions</li>
            </ul>
          </NeoCard>
        </div>
      </div>
    </SlideContainer>
  );
};
