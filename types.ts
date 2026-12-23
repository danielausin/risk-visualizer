import React from 'react';

export type AssetId = string;

export interface Asset {
  id: AssetId;
  name: string;
  layer: number;
  description: string;
  icon: React.FC<{ className?: string }>;
  dependsOn: AssetId[];
  value: number;
}

export type ViewMode = 'default' | 'accumulatedValue' | 'repercussion';

export interface Coordinates {
  x: number;
  y: number;
  width: number;
  height: number;
}
