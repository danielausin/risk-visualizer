import React from 'react';
import { ShieldCheckIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-gray-800/50 border-b border-gray-700 shadow-lg p-4">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <ShieldCheckIcon className="h-8 w-8 text-cyan-400" />
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-wide">CTEM & PILAR Risk Visualizer</h1>
          <p className="text-sm text-gray-400">Visualizing Asset Dependencies and Risk Flow</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
