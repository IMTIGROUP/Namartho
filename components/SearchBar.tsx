import React, { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';

interface SearchBarProps {
  onSearch: (name: string) => void;
  isLoading: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto -mt-6 relative z-20 px-4">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative flex items-center shadow-xl rounded-full bg-white overflow-hidden border-2 border-transparent focus-within:border-teal-500 transition-all duration-300">
          <div className="pl-6 text-gray-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter a name (e.g., 'Anjali', 'Rahim', 'David')..."
            className="w-full py-4 px-4 text-lg text-gray-700 placeholder-gray-400 outline-none"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 font-medium transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span className="hidden sm:inline">Searching...</span>
              </>
            ) : (
              <span className="font-bengali">খুঁজুন</span>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};