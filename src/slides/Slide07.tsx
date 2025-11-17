import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide07: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="neo-heading uppercase">KEY FINDING #1</h2>
          <p className="neo-subheading mt-2">ERC-1155: The Superior Gaming Standard</p>
        </div>

        <NeoCard className="mt-8">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-4 border-black">
                <th className="text-left p-4 neo-subheading uppercase">FEATURE</th>
                <th className="text-left p-4 neo-subheading uppercase border-l-4 border-black">ERC-721</th>
                <th className="text-left p-4 neo-subheading uppercase border-l-4 border-black">ERC-1155</th>
              </tr>
            </thead>
            <tbody className="neo-body">
              <tr className="border-b-4 border-black">
                <td className="p-4 font-bold">Token Types</td>
                <td className="p-4 border-l-4 border-black">NFT only</td>
                <td className="p-4 border-l-4 border-black">Fungible + NFT + Semi</td>
              </tr>
              <tr className="border-b-4 border-black">
                <td className="p-4 font-bold">Efficiency</td>
                <td className="p-4 border-l-4 border-black">Single transfers</td>
                <td className="p-4 border-l-4 border-black">Batch transfers</td>
              </tr>
              <tr className="border-b-4 border-black">
                <td className="p-4 font-bold">Gas Costs</td>
                <td className="p-4 border-l-4 border-black">High</td>
                <td className="p-4 border-l-4 border-black">Low</td>
              </tr>
              <tr>
                <td className="p-4 font-bold">Gaming Use</td>
                <td className="p-4 border-l-4 border-black">Poor</td>
                <td className="p-4 border-l-4 border-black">Optimal</td>
              </tr>
            </tbody>
          </table>
        </NeoCard>

        <p className="neo-body text-center mt-6 font-bold">
          CONCLUSION: ERC-1155 is purpose-built for gaming economies with superior efficiency
        </p>
      </div>
    </SlideContainer>
  );
};
