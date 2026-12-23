import React from 'react';
import type { ViewMode, Asset, AssetId } from '../types';
import { InfoIcon, ArrowDownIcon, ArrowUpIcon } from './icons';

interface ExplanationPanelProps {
  viewMode: ViewMode;
  selectedAssetId?: AssetId | null;
  threatenedAssetId?: AssetId | null;
  accumulatedValueAssets?: Set<AssetId>;
  repercussionAssets?: Set<AssetId>;
  assets?: Record<string, Asset>;
  totalRepercussedValue?: number;
  accumulatedValues?: Record<AssetId, number>;
}

const DefaultContent: React.FC = () => (
  <>
    <div className="flex items-center gap-3 mb-3">
      <InfoIcon className="w-6 h-6 text-indigo-400" />
      <h3 className="text-lg font-bold text-white">How to Use This Tool</h3>
    </div>
    <p className="text-gray-300 text-sm">
      This diagram illustrates how assets in an organization are interconnected.
    </p>
    <ul className="mt-4 space-y-3 text-sm">
      <li className="flex gap-3">
        <span className="text-indigo-400 font-bold">1.</span>
        <span className="text-gray-300">
          <strong>Click any asset</strong> to see how its 'Accumulated Value' is calculated from all the business processes that depend on it.
        </span>
      </li>
      <li className="flex gap-3">
        <span className="text-indigo-400 font-bold">2.</span>
        <span className="text-gray-300">
          <strong>Hover over an asset</strong> and click 'Simulate Threat' to see the cascading 'Repercussion' of a failure.
        </span>
      </li>
    </ul>
  </>
);

const AccumulatedValueContent: React.FC<Omit<ExplanationPanelProps, 'viewMode'>> = ({
  selectedAssetId,
  accumulatedValueAssets,
  assets,
  accumulatedValues,
}) => {
  // FIX: Redefined `selectedAsset` to be more explicit and aid TypeScript's type inference.
  // This resolves an error where `selectedAsset.id` was inferred as `unknown` and could not be used as an index type.
  const selectedAsset = (selectedAssetId && assets) ? (assets[selectedAssetId] || null) : null;
  const dependents = selectedAssetId && accumulatedValueAssets && assets
    ? Array.from(accumulatedValueAssets)
        .filter(id => id !== selectedAssetId)
        .map(id => assets[id])
        .filter((asset): asset is Asset => !!asset)
        .sort((a, b) => b.layer - a.layer)
    : [];

  return (
    <>
      <div className="flex items-center gap-3 mb-3">
        <ArrowDownIcon className="w-6 h-6 text-cyan-400" />
        <h3 className="text-lg font-bold text-white">Value Accumulation</h3>
      </div>
      <p className="text-gray-300 text-sm">
        The <strong className="text-cyan-300">Accumulated Value (AV)</strong> of an asset is its own base value plus the base values of all assets that depend on it. This represents its true criticality.
      </p>
      {selectedAsset && (
        <div className="mt-4 pt-4 border-t border-gray-600">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-bold text-base text-white">
              AV Calculation for <span className="text-cyan-300">{selectedAsset.name}</span>
            </h4>
            <div className="text-right">
              <div className="font-bold text-lg text-cyan-300">{accumulatedValues?.[selectedAsset.id]}</div>
              <div className="text-xs text-gray-400">Total AV</div>
            </div>
          </div>
          <ul className="space-y-1 text-sm text-gray-300 max-h-48 overflow-y-auto pr-2">
            <li className="flex justify-between">
              <span>Base Value ({selectedAsset.name})</span>
              <span className="font-mono text-gray-400">{selectedAsset.value}</span>
            </li>
            {dependents.map(asset => (
              <li key={asset.id} className="flex justify-between">
                <span className="flex items-center gap-2">
                  <span className="text-cyan-400">+</span>
                  <span>From {asset.name}</span>
                </span>
                <span className="font-mono text-gray-400">{asset.value}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

const RepercussionContent: React.FC<Omit<ExplanationPanelProps, 'viewMode'>> = ({
  threatenedAssetId,
  repercussionAssets,
  assets,
  totalRepercussedValue,
}) => (
  <>
    <div className="flex items-center gap-3 mb-3">
      <ArrowUpIcon className="w-6 h-6 text-pink-400" />
      <h3 className="text-lg font-bold text-white">Upward Flow: Repercussion of Incidents</h3>
    </div>
    <p className="text-gray-300 text-sm">
      A threat to an asset creates a "blast radius" of impacted services. The total value of all affected assets represents the business loss from the incident.
    </p>
    {threatenedAssetId && repercussionAssets && assets && (
       <div className="mt-4 pt-4 border-t border-gray-600">
        <div className="flex justify-between items-center mb-2">
            <h4 className="font-bold text-base text-white">Impacted Assets</h4>
            <div className="text-right">
                <div className="font-bold text-lg text-pink-300">-{totalRepercussedValue}</div>
                <div className="text-xs text-gray-400">Total Value Lost</div>
            </div>
        </div>
        <ul className="space-y-1 text-sm list-disc list-inside text-gray-300 max-h-48 overflow-y-auto pr-2">
          {Array.from(repercussionAssets)
            .map((id: AssetId) => assets[id])
            .filter((asset): asset is Asset => !!asset)
            .sort((a, b) => b.layer - a.layer)
            .map(asset => (
              <li key={asset.id} className={`flex justify-between ${asset.id === threatenedAssetId ? 'text-pink-300 font-bold' : ''}`}>
                <span>{asset.name} {asset.id === threatenedAssetId && <span className="font-normal text-pink-400/80">- Threat</span>}</span>
                <span className="font-mono">-{asset.value}</span>
              </li>
          ))}
        </ul>
      </div>
    )}
  </>
);

const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ viewMode, ...props }) => {
  const renderContent = () => {
    switch (viewMode) {
      case 'accumulatedValue':
        return <AccumulatedValueContent {...props} />;
      case 'repercussion':
        return <RepercussionContent {...props} />;
      default:
        return <DefaultContent />;
    }
  };

  return (
    <div className="bg-gray-800/50 rounded-lg p-4 sm:p-5 border border-gray-700 h-full">
      {renderContent()}
    </div>
  );
};

export default ExplanationPanel;