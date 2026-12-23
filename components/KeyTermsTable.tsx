import React from 'react';
import { BookOpenIcon } from './icons';

const terms = [
  { spanish: 'Activo', english: 'Asset', ctem: 'Entity within the attack surface.' },
  { spanish: 'Amenaza', english: 'Threat', ctem: 'Potential cause of an incident.' },
  { spanish: 'Dependencias', english: 'Dependencies', ctem: 'Mapping of critical paths and blast radius.' },
  { spanish: 'Valores Acumulados', english: 'Accumulated Values', ctem: 'Inherited criticality/prioritization.' },
  { spanish: 'Valores Repercutidos', english: 'Repercussed/Impacted Values', ctem: 'Potential business impact/blast radius.' },
  { spanish: 'Equipamiento', english: 'Infrastructure/Hardware', ctem: 'Technical assets supporting the business.' },
  { spanish: 'Instalaciones', english: 'Facilities', ctem: 'Physical security/Operational environment.' },
];

const KeyTermsTable: React.FC = () => {
  return (
    <div className="bg-gray-800/50 rounded-lg p-4 sm:p-5 border border-gray-700">
      <div className="flex items-center gap-3 mb-4">
        <BookOpenIcon className="w-6 h-6 text-indigo-400" />
        <h3 className="text-lg font-bold text-white">Key Terms Glossary</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-700/50 text-xs text-gray-300 uppercase">
            <tr>
              <th scope="col" className="px-4 py-2">Spanish Term</th>
              <th scope="col" className="px-4 py-2">English Translation</th>
              <th scope="col" className="px-4 py-2">CTEM Principle</th>
            </tr>
          </thead>
          <tbody>
            {terms.map((term, index) => (
              <tr key={index} className="border-b border-gray-700 hover:bg-gray-700/30">
                <td className="px-4 py-2 font-medium text-gray-200">{term.spanish}</td>
                <td className="px-4 py-2 text-gray-300">{term.english}</td>
                <td className="px-4 py-2 text-gray-400">{term.ctem}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KeyTermsTable;
