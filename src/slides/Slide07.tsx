import React from 'react';
import { SlideContainer } from '../components/SlideContainer';
import { NeoCard } from '../components/NeoCard';

export const Slide07: React.FC = () => {
  return (
    <SlideContainer>
      <div className="space-y-10">
        <div className="neo-box text-center py-6">
          <h2 className="neo-heading text-white">KEY FINDING #1</h2>
          <p className="neo-subheading mt-3 text-white">ERC-1155: The Superior Gaming Standard</p>
        </div>

        <NeoCard className="mt-10 neo-shadow-lg">
          <table className="w-full border-collapse">
            <thead>
              <tr className="neo-box">
                <th className="text-left p-5 neo-subheading text-white">FEATURE</th>
                <th className="text-left p-5 neo-subheading text-white border-l-5 border-white">ERC-721</th>
                <th className="text-left p-5 neo-subheading text-white border-l-5 border-white">ERC-1155</th>
              </tr>
            </thead>
            <tbody className="neo-body-bold">
              <tr className="border-b-5 border-black">
                <td className="p-5 font-black">Token Types</td>
                <td className="p-5 border-l-5 border-black">NFT only</td>
                <td className="p-5 border-l-5 border-black">Fungible + NFT + Semi</td>
              </tr>
              <tr className="border-b-5 border-black">
                <td className="p-5 font-black">Efficiency</td>
                <td className="p-5 border-l-5 border-black">Single transfers</td>
                <td className="p-5 border-l-5 border-black">Batch transfers</td>
              </tr>
              <tr className="border-b-5 border-black">
                <td className="p-5 font-black">Gas Costs</td>
                <td className="p-5 border-l-5 border-black">High</td>
                <td className="p-5 border-l-5 border-black">Low</td>
              </tr>
              <tr>
                <td className="p-5 font-black">Gaming Use</td>
                <td className="p-5 border-l-5 border-black">Poor</td>
                <td className="p-5 border-l-5 border-black bg-black text-white font-black">OPTIMAL</td>
              </tr>
            </tbody>
          </table>
        </NeoCard>

        <div className="neo-box text-center py-6 mt-8">
          <p className="neo-body-bold text-white uppercase">
            CONCLUSION: ERC-1155 is purpose-built for gaming economies with superior efficiency
          </p>
        </div>
      </div>
    </SlideContainer>
  );
};
