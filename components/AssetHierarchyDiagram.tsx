import React, { useState, useLayoutEffect, useRef } from 'react';
import AssetNode from './AssetNode';
import { ASSET_HIERARCHY } from '../constants';
import type { Asset, AssetId, Coordinates, ViewMode } from '../types';

interface AssetHierarchyDiagramProps {
  assets: Record<string, Asset>;
  onAssetClick: (asset: Asset) => void;
  onThreatSimulate: (asset: Asset) => void;
  viewMode: ViewMode;
  accumulatedValueAssets: Set<AssetId>;
  repercussionAssets: Set<AssetId>;
  threatenedAssetId: AssetId | null;
  selectedAssetId: AssetId | null;
  displayValues: Record<AssetId, number>;
}

const AssetHierarchyDiagram: React.FC<AssetHierarchyDiagramProps> = ({
  assets,
  onAssetClick,
  onThreatSimulate,
  viewMode,
  accumulatedValueAssets,
  repercussionAssets,
  threatenedAssetId,
  selectedAssetId,
  displayValues,
}) => {
  const [coords, setCoords] = useState<Record<AssetId, Coordinates>>({});
  const nodeRefs = useRef<Record<AssetId, HTMLDivElement | null>>({});
  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const newCoords: Record<AssetId, Coordinates> = {};
    const containerRect = containerRef.current?.getBoundingClientRect();
    if (!containerRect) return;

    for (const id in nodeRefs.current) {
      const el = nodeRefs.current[id];
      if (el) {
        const rect = el.getBoundingClientRect();
        newCoords[id] = {
          x: rect.left - containerRect.left,
          y: rect.top - containerRect.top,
          width: rect.width,
          height: rect.height,
        };
      }
    }
    setCoords(newCoords);
  }, [assets]); // Rerun on asset change if ever dynamic

  const getLinePoints = (fromId: AssetId, toId: AssetId) => {
    const from = coords[fromId];
    const to = coords[toId];
    if (!from || !to) return null;

    // From asset's bottom center
    const x1 = from.x + from.width / 2;
    const y1 = from.y + from.height;

    // To asset's top center
    const x2 = to.x + to.width / 2;
    const y2 = to.y;

    return { x1, y1, x2, y2 };
  };
  
  const allAssets = Object.values(assets);

  return (
    <div ref={containerRef} className="relative flex-grow flex flex-col justify-around p-4 h-full">
      {ASSET_HIERARCHY.map((layer, layerIndex) => (
        <div key={layerIndex} className="flex justify-around items-center my-4">
          {layer.map((asset) => {
             const isHighlighted = viewMode === 'accumulatedValue' && accumulatedValueAssets.has(asset.id);
             const isImpacted = viewMode === 'repercussion' && repercussionAssets.has(asset.id);

            return (
              <div key={asset.id} ref={el => { nodeRefs.current[asset.id] = el; }}>
                 <AssetNode
                    asset={asset}
                    onClick={onAssetClick}
                    onThreatSimulate={onThreatSimulate}
                    isDimmed={viewMode !== 'default' && !isHighlighted && !isImpacted}
                    isHighlighted={isHighlighted}
                    isImpacted={isImpacted}
                    isThreatSource={asset.id === threatenedAssetId}
                    isSelectedSource={asset.id === selectedAssetId}
                    displayValue={displayValues[asset.id] || 0}
                  />
              </div>
            );
          })}
        </div>
      ))}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        <style>{`
          .flow-line {
            stroke-dasharray: 7 3;
            animation: dash 40s linear infinite;
          }
          @keyframes dash {
            to {
              stroke-dashoffset: -1000;
            }
          }
        `}</style>
        <defs>
          <marker id="arrowhead-default" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#4b5563" />
          </marker>
           <marker id="arrowhead-value" markerWidth="12" markerHeight="8" refX="11" refY="4" orient="auto-start-reverse">
            <polygon points="0 4, 12 0, 12 8" fill="#22d3ee" />
          </marker>
          <marker id="arrowhead-impact" markerWidth="12" markerHeight="8" refX="11" refY="4" orient="auto">
            <polygon points="0 0, 12 4, 0 8" fill="#f472b6" />
          </marker>
        </defs>
        {/* FIX: Explicitly type `asset` as `Asset` to fix type inference issue where it was considered `unknown`. */}
        {allAssets.map((asset: Asset) => 
          asset.dependsOn.map(depId => {
            const points = getLinePoints(asset.id, depId);
            if (!points) return null;

            const isValuePath = accumulatedValueAssets.has(asset.id) && accumulatedValueAssets.has(depId);
            const isImpactPath = repercussionAssets.has(asset.id) && repercussionAssets.has(depId);

            let strokeColor = '#4b5563'; // gray-600
            let strokeWidth = 1.5;
            let markerEnd = 'url(#arrowhead-default)';
            let markerStart = '';
            let extraClass = 'opacity-50';

            if (viewMode === 'accumulatedValue' && isValuePath) {
                strokeColor = '#22d3ee'; // cyan-400
                strokeWidth = 2.5;
                markerEnd = '';
                markerStart = 'url(#arrowhead-value)';
                extraClass = 'opacity-100 transition-opacity duration-500 flow-line';
            } else if (viewMode === 'repercussion' && isImpactPath) {
                strokeColor = '#f472b6'; // pink-400
                strokeWidth = 2.5;
                markerEnd = 'url(#arrowhead-impact)';
                markerStart = '';
                extraClass = 'opacity-100 transition-opacity duration-500 flow-line';
            }

            return (
              <line
                key={`${asset.id}-${depId}`}
                x1={points.x1}
                y1={points.y1}
                x2={points.x2}
                y2={points.y2}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                markerEnd={markerEnd}
                markerStart={markerStart}
                className={extraClass}
              />
            );
          })
        )}
      </svg>
    </div>
  );
};

export default AssetHierarchyDiagram;