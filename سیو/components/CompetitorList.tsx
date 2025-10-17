
import React from 'react';
import { Competitor } from '../types';

interface CompetitorListProps {
  competitors: Competitor[];
  onRemove: (id: number) => void;
}

const CompetitorList: React.FC<CompetitorListProps> = ({ competitors, onRemove }) => {
  if (competitors.length === 0) {
    return null;
  }

  return (
    <div className="mt-6">
      <h3 className="font-semibold mb-2 text-gray-300">لیست رقبا:</h3>
      <ul className="space-y-2">
        {competitors.map((competitor) => (
          <li key={competitor.id} className="flex justify-between items-center bg-gray-700 p-3 rounded-lg">
            <span className="text-gray-200 truncate" style={{direction: 'ltr'}}>{competitor.url}</span>
            <button
              onClick={() => onRemove(competitor.id)}
              className="text-red-400 hover:text-red-300 ml-4 text-sm font-semibold"
            >
              حذف
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CompetitorList;
