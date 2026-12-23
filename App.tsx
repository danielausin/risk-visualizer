import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import AssetHierarchyDiagram from './components/AssetHierarchyDiagram';
import ExplanationPanel from './components/ExplanationPanel';
import KeyTermsTable from './components/KeyTermsTable';
import { ASSET_HIERARCHY, ASSETS } from './constants';
import type { ViewMode, Asset, AssetId } from './types';
import { ResetIcon } from './components/icons';
import Legend from './components/Legend';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('default');
  const [threatenedAssetId, setThreatenedAssetId] = useState<AssetId | null>(null);
  const [selectedAssetId, setSelectedAssetId] = useState<AssetId | null>(null);

  const allAssets = useMemo(() => ASSET_HIERARCHY.flat(), []);

  const getDependencies = useCallback((assetId: AssetId): AssetId[] => {
    const asset = allAssets.find(a => a.id === assetId);
    if (!asset) return [];
    
    let allDeps = [...asset.dependsOn];
    asset.dependsOn.forEach(depId => {
      allDeps = [...allDeps, ...getDependencies(depId)];
    });
    
    return [...new Set(allDeps)];
  }, [allAssets]);

  const getDependents = useCallback((assetId: AssetId): AssetId[] => {
    let dependents: AssetId[] = [];
    for (const asset of allAssets) {
      if (asset.dependsOn.includes(assetId)) {
        dependents.push(asset.id);
        dependents = [...dependents, ...getDependents(asset.id)];
      }
    }
    return [...new Set(dependents)];
  }, [allAssets]);

  const accumulatedValueAssets = useMemo(() => {
    if (viewMode !== 'accumulatedValue' || !selectedAssetId) return new Set<AssetId>();
    // Corrected Logic: To calculate AV, we need to find all assets that DEPEND ON the selected one (upward flow).
    const dependents = getDependents(selectedAssetId);
    return new Set([selectedAssetId, ...dependents]);
  }, [viewMode, selectedAssetId, getDependents]);

  const repercussionAssets = useMemo(() => {
    if (viewMode !== 'repercussion' || !threatenedAssetId) return new Set<AssetId>();
    const dependents = getDependents(threatenedAssetId);
    return new Set([threatenedAssetId, ...dependents]);
  }, [viewMode, threatenedAssetId, getDependents]);

  const accumulatedValues = useMemo(() => {
    const values: Record<AssetId, number> = {};
    const allAssetIds = Object.keys(ASSETS);

    for (const assetId of allAssetIds) {
      const asset = ASSETS[assetId];
      if (!asset) continue;

      // Get all unique assets that depend on this one, directly or indirectly.
      const allDependents = getDependents(assetId);
      
      // The accumulated value is the asset's own base value plus the sum of the base values of all assets that rely on it.
      // This prevents double-counting upstream values and provides a true measure of criticality.
      const dependentsValue = allDependents.reduce((sum, depId) => {
        return sum + (ASSETS[depId]?.value || 0);
      }, 0);

      values[assetId] = asset.value + dependentsValue;
    }

    return values;
  }, [getDependents]);

  const displayValues = useMemo(() => {
      if (viewMode === 'accumulatedValue') {
          return accumulatedValues;
      }
      const defaultValues: Record<AssetId, number> = {};
      // FIX: Replaced for...in loop with Object.keys() and a for...of loop to ensure proper type inference for asset IDs. The 'unknown' type error suggests a problem with how for...in was being interpreted.
      for (const id of Object.keys(ASSETS)) {
          defaultValues[id] = ASSETS[id].value;
      }
      return defaultValues;
  }, [viewMode, accumulatedValues]);

  const totalRepercussedValue = useMemo(() => {
      if (viewMode !== 'repercussion' || repercussionAssets.size === 0) return 0;
      
      // FIX: Explicitly typed the `sum` accumulator as `number` to fix an issue where it was being inferred as `unknown`.
      return Array.from(repercussionAssets).reduce((sum: number, assetId: AssetId) => {
          return sum + (ASSETS[assetId]?.value || 0);
      }, 0);
  }, [viewMode, repercussionAssets]);

  const handleAssetClick = (asset: Asset) => {
    setThreatenedAssetId(null);
    setSelectedAssetId(asset.id);
    setViewMode('accumulatedValue');
  };

  const handleThreatSimulation = (asset: Asset) => {
    setSelectedAssetId(null);
    setThreatenedAssetId(asset.id);
    setViewMode('repercussion');
  };

  const resetView = () => {
    setViewMode('default');
    setThreatenedAssetId(null);
    setSelectedAssetId(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col lg:flex-row p-4 sm:p-6 lg:p-8 gap-6">
        <div className="flex-grow lg:w-2/3 flex flex-col gap-6">
          <div className="flex-grow flex flex-col rounded-lg bg-gray-800/50 p-4 border border-gray-700 relative">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-cyan-400">Asset Dependency Map</h2>
              <button
                onClick={resetView}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={viewMode === 'default'}
                aria-label="Reset View"
              >
                <ResetIcon />
                Reset
              </button>
            </div>
            <AssetHierarchyDiagram
              assets={ASSETS}
              onAssetClick={handleAssetClick}
              onThreatSimulate={handleThreatSimulation}
              viewMode={viewMode}
              accumulatedValueAssets={accumulatedValueAssets}
              repercussionAssets={repercussionAssets}
              threatenedAssetId={threatenedAssetId}
              selectedAssetId={selectedAssetId}
              displayValues={displayValues}
            />
          </div>
          <Legend />
        </div>
        <aside className="w-full lg:w-1/3 flex flex-col gap-6">
          <ExplanationPanel
            viewMode={viewMode}
            selectedAssetId={selectedAssetId}
            threatenedAssetId={threatenedAssetId}
            accumulatedValueAssets={accumulatedValueAssets}
            repercussionAssets={repercussionAssets}
            assets={ASSETS}
            totalRepercussedValue={totalRepercussedValue}
            accumulatedValues={accumulatedValues}
          />
          <KeyTermsTable />
        </aside>
      </main>
    </div>
  );
};

export default App;