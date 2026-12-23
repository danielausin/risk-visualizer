import React from 'react';
import type { Asset } from '../types';
import { ThreatIcon } from './icons';

interface AssetNodeProps {
  asset: Asset;
  onClick: (asset: Asset) => void;
  onThreatSimulate: (asset: Asset) => void;
  isDimmed: boolean;
  isHighlighted: boolean;
  isImpacted: boolean;
  isThreatSource: boolean;
  isSelectedSource: boolean;
  displayValue: number;
}

const AssetNode: React.FC<AssetNodeProps> = ({
  asset,
  onClick,
  onThreatSimulate,
  isDimmed,
  isHighlighted,
  isImpacted,
  isThreatSource,
  isSelectedSource,
  displayValue,
}) => {
  const baseClasses = "relative group w-36 sm:w-48 p-3 sm:p-4 rounded-lg shadow-lg border-2 transition-all duration-300 cursor-pointer flex flex-col items-center text-center z-10";

  const stateClasses = isDimmed
    ? 'bg-gray-700 border-gray-600 opacity-30 hover:opacity-100'
    : isImpacted
    ? 'bg-red-800/40 border-pink-400 shadow-pink-500/30'
    : isHighlighted
    ? 'bg-sky-800/40 border-cyan-400 shadow-cyan-500/30'
    : 'bg-gray-800 border-gray-700 hover:border-indigo-500 hover:bg-gray-700/50';
    
  const sourceRingClasses = isThreatSource ? 'ring-4 ring-pink-500 ring-offset-4 ring-offset-gray-900' : isSelectedSource ? 'ring-4 ring-cyan-500 ring-offset-4 ring-offset-gray-900' : '';

  const IconComponent = asset.icon;
  const isAccumulatedViewActive = isHighlighted || isSelectedSource;

  return (
    <div
      className={`${baseClasses} ${stateClasses} ${sourceRingClasses}`}
      onClick={() => onClick(asset)}
    >
       <div className={`absolute top-1 right-1 text-xs font-bold px-2 py-0.5 rounded-full ${
          isDimmed ? 'bg-gray-600 text-gray-200'
          : isImpacted ? 'bg-pink-500 text-white'
          : isHighlighted ? 'bg-cyan-500 text-white'
          : 'bg-gray-600 text-gray-200'
      }`}>
        <span className="opacity-75">{isAccumulatedViewActive ? 'AV: ' : 'V: '}</span>
        {isImpacted ? `-${displayValue}` : displayValue}
      </div>

      <IconComponent className="h-8 w-8 sm:h-10 sm:w-10 mt-4 mb-2 text-gray-300" />
      <h3 className="text-sm sm:text-base font-bold text-white">{asset.name}</h3>
      <p className="text-xs text-gray-400 hidden sm:block mt-1">{asset.description}</p>
      
      {!isDimmed && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onThreatSimulate(asset);
          }}
          className="absolute -bottom-4 flex items-center gap-1.5 px-3 py-1 bg-red-600 text-white text-xs font-semibold rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-gray-800 z-20"
          aria-label={`Simulate threat on ${asset.name}`}
        >
          <ThreatIcon />
          Simulate Threat
        </button>
      )}
    </div>
  );
};

export default AssetNode;
