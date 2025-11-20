import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { ResultCard } from './components/ResultCard';
import { analyzeName } from './services/geminiService';
import { NameDetails } from './types';
import { Info } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<NameDetails | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [searchedName, setSearchedName] = useState<string>("");

  const handleSearch = useCallback(async (name: string) => {
    setLoading(true);
    setError(null);
    setData(null);
    setSearchedName(name);

    try {
      const result = await analyzeName(name);
      setData(result);
    } catch (err) {
      console.error("Error fetching name details:", err);
      setError("দুঃখিত, তথ্য খুঁজে পাওয়া যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন। (Sorry, could not fetch details. Please try again.)");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />
      
      <main>
        <SearchBar onSearch={handleSearch} isLoading={loading} />

        {error && (
          <div className="max-w-2xl mx-auto mt-8 px-4">
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-sm">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700 font-bengali">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!data && !loading && !error && (
            <div className="max-w-2xl mx-auto mt-16 text-center px-4">
                <div className="inline-flex items-center justify-center p-4 bg-teal-50 rounded-full mb-4">
                    <Info className="text-teal-600" size={24} />
                </div>
                <h2 className="text-xl font-semibold text-gray-800 mb-2 font-bengali">কীভাবে ব্যবহার করবেন?</h2>
                <p className="text-gray-500">
                    Enter any name above to discover its hidden meanings, origin, and history in Bangla. 
                    Supports names from all cultures!
                </p>
            </div>
        )}

        {data && <ResultCard data={data} originalQuery={searchedName} />}
      </main>
    </div>
  );
}

export default App;