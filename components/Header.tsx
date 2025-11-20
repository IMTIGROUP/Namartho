import React from 'react';
import { BookOpen } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="bg-teal-700 text-white py-8 px-4 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="pattern-circles" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="20" cy="20" r="2" fill="currentColor" />
          </pattern>
          <rect x="0" y="0" width="100%" height="100%" fill="url(#pattern-circles)" />
        </svg>
      </div>
      <div className="max-w-3xl mx-auto flex flex-col items-center text-center relative z-10">
        <div className="bg-white/20 p-3 rounded-full mb-4 backdrop-blur-sm">
          <BookOpen size={32} className="text-yellow-300" />
        </div>
        <h1 className="text-4xl font-bold font-bengali mb-2">নামার্থ (Namartho)</h1>
        <p className="text-teal-100 text-lg">
          Discover the history and meaning of names in Bangla
        </p>
      </div>
    </header>
  );
};