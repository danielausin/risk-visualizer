import React from 'react';

const Legend: React.FC = () => {
  return (
    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
      <h4 className="font-bold text-sm text-white mb-3">Legend</h4>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-xs text-gray-300">
        <div>
          <h5 className="font-semibold text-gray-200 mb-2">Asset State</h5>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-indigo-500 bg-gray-700/50 flex-shrink-0"></div>
              <span>Default</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-cyan-400 bg-sky-800/40 flex-shrink-0"></div>
              <span>Value Flow</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded border-2 border-pink-400 bg-red-800/40 flex-shrink-0"></div>
              <span>Impact</span>
            </div>
          </div>
        </div>
        <div>
          <h5 className="font-semibold text-gray-200 mb-2">Value Calculations</h5>
          <ul className="space-y-3">
            <li>
              <div className="flex items-center gap-2">
                <span className="font-mono bg-gray-600 px-1.5 py-0.5 rounded">V: 100</span>
                <strong>Base Value</strong>
              </div>
              <p className="mt-1 text-gray-400 pl-1">The intrinsic value of a single asset.</p>
            </li>
            <li>
              <div className="flex items-center gap-2">
                <span className="font-mono bg-cyan-500 text-white px-1.5 py-0.5 rounded">AV: 500</span>
                <strong>Accumulated Value</strong>
              </div>
              <p className="mt-1 text-gray-400 pl-1">
                Sum of an asset's Base Value plus the <strong>Base Values</strong> of all assets that depend on it. Represents the total value at risk if this asset fails.
              </p>
            </li>
            <li>
              <div className="flex items-center gap-2">
                <span className="font-mono bg-pink-500 text-white px-1.5 py-0.5 rounded">-100</span>
                <strong>Impacted Value</strong>
              </div>
              <p className="mt-1 text-gray-400 pl-1">
                The Base Value lost when an asset is compromised. Total impact is the sum of all affected assets' Base Values.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Legend;